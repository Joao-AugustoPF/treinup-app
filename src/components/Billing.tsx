import { useCallback, useRef, useState } from 'react';
import { AppState, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import * as Browser from 'expo-web-browser';
import { useTenant } from '@/src/context/TenantContext';
import { useStudent } from '@/src/context/StudentContext';
import { AppText, Button, Card, State, useColors } from '@/src/ui';
import type { Api } from '@/src/api/types';
import { checkout, invoices, payments } from '@/src/services/payment';
import { AutomaticPayments } from './AutomaticPayments';

const money = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
const period = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const labels = { pago: 'Pago', atrasado: 'Em atraso', pendente: 'Em aberto' };
const methods = {
  pix: 'Pix',
  dinheiro: 'Dinheiro',
  cartao_credito: 'Crédito',
  cartao_debito: 'Débito',
};
export function Billing() {
  const { membership } = useTenant();
  if (!membership?.alunoId)
    return <State title="Vínculo de aluno indisponível" />;
  return (
    <Invoices
      key={membership.academiaId + ':' + membership.alunoId}
      academy={membership.academiaId}
      student={membership.alunoId}
    />
  );
}
function Invoices({ academy, student }: { academy: number; student: number }) {
  const c = useColors();
  const { plans, canTrain, access, status, online, reload } = useStudent();
  const [page, setPage] = useState(0);
  const [data, setData] = useState<Api['PaginaMensalidade']>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [paying, setPaying] = useState(false);
  const active = useRef(false);
  const pending = useRef(false);
  const current = useRef<AbortController | null>(null);
  const load = useCallback(async () => {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    setLoading(true);
    setError('');
    try {
      const result = await invoices(academy, student, page, controller.signal);
      if (!controller.signal.aborted) setData(result);
    } catch {
      if (!controller.signal.aborted)
        setError('Não foi possível consultar as mensalidades.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, [academy, student, page]);
  const refresh = useCallback(() => {
    void reload();
    void load();
  }, [reload, load]);
  useFocusEffect(
    useCallback(() => {
      active.current = true;
      refresh();
      const listener = AppState.addEventListener('change', (state) => {
        if (state === 'active') void load();
      });
      return () => {
        active.current = false;
        current.current?.abort();
        listener.remove();
      };
    }, [load, refresh]),
  );
  async function pay(id: number) {
    if (pending.current) return;
    pending.current = true;
    setPaying(true);
    setNotice('Preparando pagamento…');
    try {
      const url = await checkout(academy, id);
      if (active.current) {
        setNotice(
          'Após pagar, atualize a situação. A confirmação pode levar alguns minutos.',
        );
        await Browser.openBrowserAsync(url);
      }
    } catch {
      if (active.current)
        setNotice(
          'Não foi possível abrir o pagamento. Atualize a situação antes de tentar novamente.',
        );
    } finally {
      pending.current = false;
      setPaying(false);
      if (active.current) refresh();
    }
  }
  return (
    <>
      <Card>
        {plans.length ? (
          <AutomaticPayments />
        ) : (
          <AppText weight="bold" size={18}>
            {status}
          </AppText>
        )}
        {!canTrain && (
          <AppText color={c.sub}>
            {access === 'em_atraso' && online
              ? 'Confira as parcelas em atraso para voltar a treinar.'
              : 'Fale com a equipe para liberar treinos e reservas.'}
          </AppText>
        )}
      </Card>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <AppText weight="bold" size={20}>
          Histórico
        </AppText>
        <Button
          title="Atualizar"
          variant="ghost"
          disabled={loading}
          onPress={refresh}
        />
      </View>
      {!!notice && (
        <AppText color={c.sub} accessibilityLiveRegion="polite">
          {notice}
        </AppText>
      )}
      {error ? (
        <State
          title="Mensalidades indisponíveis"
          message={error}
          onRetry={refresh}
        />
      ) : loading && !data ? (
        <State title="Carregando mensalidades" loading />
      ) : data?.items.length === 0 ? (
        <AppText color={c.sub}>Nenhuma mensalidade emitida.</AppText>
      ) : (
        data?.items.map((row) => (
          <Card key={row.id}>
            <AppText color={c.sub} weight="semibold">
              {period.format(
                new Date(row.competencia.slice(0, 7) + '-01T00:00:00Z'),
              )}
            </AppText>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <AppText weight="bold" size={20}>
                {money.format(row.valorCentavos / 100)}
              </AppText>
              <AppText
                weight="semibold"
                color={
                  row.status === 'atrasado'
                    ? c.danger
                    : row.status === 'pago'
                      ? c.success
                      : c.warning
                }
              >
                {labels[row.status]}
              </AppText>
            </View>
            <AppText color={c.sub}>
              Vencimento em {row.vencimento.split('-').reverse().join('/')}
            </AppText>
            {row.status === 'pago' ? (
              <Receipt academy={academy} id={row.id} />
            ) : !online ? (
              <AppText color={c.sub}>Pagamento direto com a equipe.</AppText>
            ) : (
              <Button
                title="Pagar com Mercado Pago"
                disabled={loading || paying}
                onPress={() => void pay(row.id)}
              />
            )}
          </Card>
        ))
      )}
      {data && data.total > 5 && (
        <View style={{ gap: 8 }}>
          <AppText>
            Página {page + 1} de {Math.ceil(data.total / 5)}
          </AppText>
          <Button
            title="Anterior"
            variant="secondary"
            disabled={!page || loading}
            onPress={() => {
              setData(undefined);
              setPage(page - 1);
            }}
          />
          <Button
            title="Próxima"
            variant="secondary"
            disabled={(page + 1) * 5 >= data.total || loading}
            onPress={() => {
              setData(undefined);
              setPage(page + 1);
            }}
          />
        </View>
      )}
    </>
  );
}
function Receipt({ academy, id }: { academy: number; id: number }) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  const current = useRef<AbortController | null>(null);
  const load = useCallback(() => {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    setResult('');
    payments(academy, id, controller.signal)
      .then((history) => {
        if (controller.signal.aborted) return;
        const payment = history.items.find((item) => !item.estornadoEm);
        setResult(
          payment
            ? methods[payment.forma] +
                ' · ' +
                new Date(payment.pagoEm).toLocaleDateString('pt-BR')
            : 'Consulte a recepção para confirmar o pagamento.',
        );
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setResult('Falha ao consultar o pagamento.');
      });
  }, [academy, id]);
  useFocusEffect(
    useCallback(() => {
      if (open) load();
      return () => current.current?.abort();
    }, [load, open]),
  );
  return (
    <View style={{ gap: 6 }}>
      <Button
        title={open ? 'Ocultar detalhes' : 'Ver pagamento'}
        variant="ghost"
        onPress={() => setOpen(!open)}
      />
      {open && <AppText>{result || 'Consultando…'}</AppText>}
      {open && result === 'Falha ao consultar o pagamento.' && (
        <Button title="Tentar novamente" variant="ghost" onPress={load} />
      )}
    </View>
  );
}
