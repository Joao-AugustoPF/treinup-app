import { useCallback, useRef, useState } from 'react';
import { AppState, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import * as Browser from 'expo-web-browser';
import { ApiError } from '@/src/api/client';
import type { Api } from '@/src/api/types';
import { AppText, Button, useColors } from '@/src/ui';
import { authorizationLink } from '@/src/services/paymentLink';
import {
  cancelRecurring,
  recurring,
  startRecurring,
  type Recurring,
} from '@/src/services/payment';

import { useStudent } from '@/src/context/StudentContext';
import { allowRecurring } from '@/src/services/plan';

const labels = {
  inativa: 'Desativado',
  pendente: 'Aguardando autorização no Mercado Pago',
  autorizada: 'Autorizado',
  pausada: 'Pausado',
  cancelando: 'Cancelamento em processamento',
  cancelada: 'Cancelado',
} satisfies Record<Recurring['situacao'], string>;
const money = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
type Plan = Api['Assinatura'];

export function AutomaticPayments() {
  const c = useColors();
  const { plans, academy, status, canTrain, online, reload } = useStudent();
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<number>();
  const [busy, setBusy] = useState(false);
  const plan =
    plans.find((p) => p.id === selected) ??
    plans.find((p) => p.ativa) ??
    plans[0];
  if (!plan) return null;
  return (
    <View style={{ gap: 12 }}>
      <AppText
        size={13}
        weight="semibold"
        color={canTrain ? c.success : c.warning}
      >
        {status}
      </AppText>
      <AppText weight="bold" size={20}>
        {plan.nome}
      </AppText>
      <AppText color={c.sub}>
        {plan.inicio.split('-').reverse().join('/')} a{' '}
        {plan.fim.split('-').reverse().join('/')}
      </AppText>
      {plan.ativa && plan.proximoVencimento && (
        <AppText size={14} color={c.sub}>
          Próximo vencimento ·{' '}
          {plan.proximoVencimento.split('-').reverse().join('/')}
        </AppText>
      )}
      {online && (
        <Button
          title={
            expanded ? 'Fechar pagamento automático' : 'Pagamento automático'
          }
          variant="secondary"
          disabled={busy}
          onPress={() => {
            if (!expanded) void reload();
            setExpanded(!expanded);
          }}
        />
      )}
      {online && expanded && (
        <>
          {plans.length > 1 &&
            plans.map((p) => (
              <Button
                key={p.id}
                title={p.nome + ' · ' + p.inicio.split('-').reverse().join('/')}
                variant={plan.id === p.id ? 'primary' : 'secondary'}
                disabled={busy}
                onPress={() => setSelected(p.id)}
              />
            ))}
          <Mandate
            key={plan.id}
            plan={plan}
            academyId={Number(academy)}
            onBusyChange={setBusy}
          />
        </>
      )}
    </View>
  );
}

function Mandate({
  plan,
  academyId,
  onBusyChange,
}: {
  plan: Plan;
  academyId: number;
  onBusyChange: (busy: boolean) => void;
}) {
  const c = useColors();
  const [data, setData] = useState<Recurring>();
  const [confirm, setConfirm] = useState<'start' | 'cancel'>();
  const [waiting, setWaiting] = useState(false);
  const [notice, setNotice] = useState('');
  const active = useRef(false);
  const pending = useRef(false);
  const current = useRef<AbortController | null>(null);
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
  const { canTrain } = useStudent();
  const allowed = canTrain && allowRecurring(plan);
  async function proceed(action: 'start' | 'cancel' | 'resume') {
    if (
      pending.current ||
      waiting ||
      !data ||
      (action !== 'cancel' && !allowed)
    )
      return;
    pending.current = true;
    onBusyChange(true);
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
    } catch (e) {
      failed = true;
      setData(undefined);
      setNotice(
        e instanceof ApiError && e.status === 409
          ? 'Este plano ainda não permite a operação. Confira as parcelas e a conta de recebimento com a equipe.'
          : 'Não foi possível confirmar a operação. Atualize antes de tentar novamente.',
      );
    } finally {
      pending.current = false;
      onBusyChange(false);
      setWaiting(false);
      if (!failed) void refresh();
    }
  }
  const start = data?.situacao === 'inativa' || data?.situacao === 'cancelada';
  return (
    <View style={{ gap: 9 }}>
      <AppText weight="bold" size={17}>
        {money.format(plan.valorCentavos / 100)} por mês
      </AppText>
      {data && (
        <AppText accessibilityLiveRegion="polite">
          {labels[data.situacao]}
        </AppText>
      )}
      {data?.situacao === 'pausada' && (
        <AppText color={c.sub}>
          A recorrência está pausada no Mercado Pago. Consulte a equipe ou
          cancele os próximos débitos antes de autorizar novamente.
        </AppText>
      )}
      {!!data?.parcelasPendentes && (
        <AppText>
          Parcelas em conciliação. Aguarde a confirmação antes de pagar
          novamente.
        </AppText>
      )}
      {!!notice && (
        <AppText color={c.danger} accessibilityRole="alert">
          {notice}
        </AppText>
      )}
      {confirm && (confirm === 'cancel' || allowed) ? (
        <>
          <AppText>
            {confirm === 'start'
              ? 'Confira valores e datas no Mercado Pago antes de autorizar as próximas parcelas.'
              : 'Cancelar os próximos débitos automáticos? Seu plano e as parcelas em aberto continuam válidos.'}
          </AppText>
          <Button
            title={
              confirm === 'start'
                ? 'Ir ao Mercado Pago'
                : 'Confirmar cancelamento'
            }
            onPress={() => void proceed(confirm)}
          />
          <Button
            title="Voltar"
            variant="ghost"
            onPress={() => setConfirm(undefined)}
          />
        </>
      ) : (
        <>
          {data && !waiting && (
            <>
              {start && allowed && (
                <Button
                  title="Autorizar pagamento mensal"
                  onPress={() => setConfirm('start')}
                />
              )}
              {allowed && data.situacao === 'pendente' && !!data.url && (
                <Button
                  title="Continuar no Mercado Pago"
                  onPress={() => void proceed('resume')}
                />
              )}
              {!start && data.situacao !== 'cancelando' && (
                <Button
                  title="Cancelar pagamento automático"
                  variant="secondary"
                  onPress={() => setConfirm('cancel')}
                />
              )}
            </>
          )}
          <Button
            title="Atualizar situação"
            variant="ghost"
            loading={waiting}
            onPress={() => void refresh()}
          />
        </>
      )}
    </View>
  );
}
