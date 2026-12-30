import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, View } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import * as Browser from 'expo-web-browser';
import { ApiError } from '../api/client';
import type { Api } from '../api/types';
import { authorizationLink } from '../services/paymentLink';
import {
  cancelRecurring,
  recurring,
  startRecurring,
  subscriptions,
  type Recurring,
} from '../services/payment';

const labels = {
  inativa: 'Desativado',
  pendente: 'Aguardando autorização no Mercado Pago',
  autorizada: 'Autorizado',
  pausada: 'Pausado',
  cancelando: 'Cancelamento em processamento',
  cancelada: 'Cancelado',
} satisfies Record<Recurring['situacao'], string>;

const amount = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
function date(value: string) {
  return value.split('-').reverse().join('/');
}

type Subscription = Api['Assinatura'];
type Props = { academyId: number; studentId: number };

export function AutomaticPayments({ academyId, studentId }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [plans, setPlans] = useState<Subscription[]>();
  const [selected, setSelected] = useState<number>();
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    if (!expanded) return;
    const controller = new AbortController();
    setError(false);
    subscriptions(academyId, studentId, controller.signal)
      .then((all) => {
        if (controller.signal.aborted) return;
        setPlans(all);
        setSelected(all.find((plan) => plan.ativa)?.id ?? all[0]?.id);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [academyId, expanded, studentId, reload]);
  const plan = plans?.find((item) => item.id === selected);
  return (
    <View style={{ gap: 8 }}>
      <Button
        mode="outlined"
        accessibilityState={{ expanded }}
        onPress={() => {
          setPlans(undefined);
          setExpanded(!expanded);
        }}
      >
        {expanded ? 'Fechar pagamento automático' : 'Pagamento automático'}
      </Button>
      {expanded && (
        <>
          {error ? (
            <Button onPress={() => setReload((n) => n + 1)}>
              Tentar carregar planos novamente
            </Button>
          ) : !plans ? (
            <ActivityIndicator />
          ) : !plans.length ? (
            <Text>Você ainda não tem um plano.</Text>
          ) : null}
          {plans &&
            plans.length > 1 &&
            plans.map((item) => (
              <Button
                key={item.id}
                accessibilityState={{ selected: item.id === selected }}
                mode={item.id === selected ? 'contained-tonal' : 'text'}
                onPress={() => setSelected(item.id)}
              >
                {item.nome} · {date(item.inicio)}
              </Button>
            ))}
          {plan && <Mandate key={plan.id} plan={plan} academyId={academyId} />}
        </>
      )}
    </View>
  );
}

function Mandate({
  plan,
  academyId,
}: {
  plan: Subscription;
  academyId: number;
}) {
  const [data, setData] = useState<Recurring>();
  const [confirm, setConfirm] = useState<'start' | 'cancel'>();
  const [waiting, setWaiting] = useState(false);
  const [notice, setNotice] = useState('');
  const active = useRef(false);
  const pending = useRef(false);
  const current = useRef<AbortController | undefined>(undefined);
  const refresh = useCallback(async () => {
    if (pending.current || !active.current) return;
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    setWaiting(true);
    setConfirm(undefined);
    setNotice('');
    try {
      const result = await recurring(academyId, plan.id, controller.signal);
      if (!controller.signal.aborted) setData(result);
    } catch {
      if (!controller.signal.aborted) {
        setData(undefined);
        setNotice(
          'Não foi possível consultar o pagamento automático. Atualize para conferir o estado.',
        );
      }
    } finally {
      if (!controller.signal.aborted) setWaiting(false);
    }
  }, [academyId, plan.id]);

  useFocusEffect(
    useCallback(() => {
      active.current = true;
      void refresh();
      const listener = AppState.addEventListener('change', (state) => {
        if (state === 'active') void refresh();
      });
      return () => {
        active.current = false;
        current.current?.abort();
        listener.remove();
      };
    }, [refresh]),
  );

  async function proceed(action: 'start' | 'cancel' | 'resume') {
    if (pending.current || waiting || !data) return;
    pending.current = true;
    current.current?.abort();
    setWaiting(true);
    setConfirm(undefined);
    setNotice('');
    let failed = false;
    try {
      if (action === 'cancel') await cancelRecurring(academyId, plan.id);
      else {
        const result =
          action === 'start' ? await startRecurring(academyId, plan.id) : data;
        if (result.situacao === 'pendente' && result.url && active.current)
          await Browser.openBrowserAsync(authorizationLink(result.url));
      }
    } catch (error) {
      failed = true;
      setData(undefined);
      setNotice(
        error instanceof ApiError && error.status === 409
          ? 'Este plano ainda não permite a operação. Confira as parcelas e a conta de recebimento com a equipe.'
          : 'Não foi possível confirmar a operação. Atualize antes de tentar novamente.',
      );
    } finally {
      pending.current = false;
      setWaiting(false);
      if (!failed) void refresh();
    }
  }
  const start = data?.situacao === 'inativa' || data?.situacao === 'cancelada';
  return (
    <View style={{ gap: 8 }}>
      <Text variant="titleSmall">
        {plan.nome} · {amount.format(plan.valorCentavos / 100)} por mês
      </Text>
      <Text>
        De {date(plan.inicio)} a {date(plan.fim)}
      </Text>
      {data && (
        <Text accessibilityLiveRegion="polite">{labels[data.situacao]}</Text>
      )}
      {!!data?.parcelasPendentes && (
        <Text>
          Parcelas em conciliação. Aguarde a confirmação antes de pagar
          novamente.
        </Text>
      )}
      {!!notice && <Text accessibilityRole="alert">{notice}</Text>}
      {confirm ? (
        <View style={{ gap: 8 }}>
          <Text>
            {confirm === 'start'
              ? 'Você vai autorizar as próximas parcelas mensais no Mercado Pago. Confira os valores e as datas antes de confirmar lá.'
              : 'Cancelar os próximos débitos automáticos? Seu plano e as parcelas em aberto continuam válidos.'}
          </Text>
          <Button mode="contained" onPress={() => proceed(confirm)}>
            {confirm === 'start'
              ? 'Ir ao Mercado Pago'
              : 'Confirmar cancelamento'}
          </Button>
          <Button onPress={() => setConfirm(undefined)}>Voltar</Button>
        </View>
      ) : (
        <>
          {data && !waiting && (
            <>
              {start && !plan.canceladaEm && (
                <Button mode="contained" onPress={() => setConfirm('start')}>
                  Autorizar pagamento mensal
                </Button>
              )}
              {data.situacao === 'pendente' && !!data.url && (
                <Button mode="contained" onPress={() => proceed('resume')}>
                  Continuar no Mercado Pago
                </Button>
              )}
              {!start && data.situacao !== 'cancelando' && (
                <Button onPress={() => setConfirm('cancel')}>
                  Cancelar pagamento automático
                </Button>
              )}
            </>
          )}
          <Button disabled={waiting} loading={waiting} onPress={refresh}>
            Atualizar situação
          </Button>
        </>
      )}
    </View>
  );
}
