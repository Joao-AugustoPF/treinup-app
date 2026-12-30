import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import * as Browser from 'expo-web-browser';
import { AutomaticPayments } from './AutomaticPayments';
import { ApiError } from '../api/client';
import type { Api } from '../api/types';
import { useTenant } from '../context/TenantContext';
import { useTheme } from '../context/ThemeContext';
import {
  checkout,
  invoices,
  payments,
  type Invoice,
} from '../services/payment';

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
const names = { pago: 'Pago', atrasado: 'Em atraso', pendente: 'Em aberto' };
const methods = {
  pix: 'Pix',
  dinheiro: 'Dinheiro',
  cartao_credito: 'Crédito',
  cartao_debito: 'Débito',
};

export function Billing() {
  const { membership } = useTenant();
  if (!membership?.alunoId) return null;
  return (
    <InvoiceList
      academyId={membership.academiaId}
      studentId={membership.alunoId}
      key={membership.academiaId + '-' + membership.alunoId}
    />
  );
}

function InvoiceList({
  academyId,
  studentId,
}: {
  academyId: number;
  studentId: number;
}) {
  const {
    paperTheme: { colors },
  } = useTheme();
  const [page, setPage] = useState(0);
  const [data, setData] = useState<Api['PaginaMensalidade']>();
  const [error, setError] = useState('');
  const [waiting, setWaiting] = useState(false);
  const [paymentId, setPaymentId] = useState<number>();
  const [notice, setNotice] = useState('');
  const active = useRef(false);
  const pending = useRef(false);
  const request = useRef<AbortController | undefined>(undefined);
  const load = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setWaiting(true);
    setError('');
    try {
      const result = await invoices(
        academyId,
        studentId,
        page,
        controller.signal,
      );
      if (!controller.signal.aborted) {
        setData(result);
        if (
          result.items.some(
            (row) => row.id === paymentId && row.status === 'pago',
          )
        ) {
          setNotice('Pagamento confirmado.');
        }
      }
    } catch {
      if (!controller.signal.aborted)
        setError('Não foi possível consultar as mensalidades.');
    } finally {
      if (!controller.signal.aborted) setWaiting(false);
    }
  }, [page, academyId, studentId, paymentId]);
  useFocusEffect(
    useCallback(() => {
      active.current = true;
      void load();
      const listener = AppState.addEventListener('change', (state) => {
        if (state === 'active') void load();
      });
      return () => {
        active.current = false;
        request.current?.abort();
        listener.remove();
      };
    }, [load]),
  );

  async function pay(row: Invoice) {
    if (pending.current) return;
    pending.current = true;
    setPaymentId(row.id);
    setNotice('Preparando o pagamento…');
    try {
      const url = await checkout(academyId, row.id);
      if (!active.current) return;
      setNotice(
        'Confira o status após pagar. A confirmação pode levar alguns minutos.',
      );
      await Browser.openBrowserAsync(url);
    } catch (e) {
      setNotice(
        e instanceof ApiError
          ? e.message
          : 'Não foi possível abrir o Mercado Pago.',
      );
    } finally {
      pending.current = false;
      if (active.current) void load();
    }
  }
  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.header}>
        <Text variant="titleMedium">Mensalidades</Text>
        <Button onPress={load} disabled={waiting} compact>
          Atualizar
        </Button>
      </View>
      <AutomaticPayments academyId={academyId} studentId={studentId} />
      {waiting && <ActivityIndicator size="small" />}
      {error ? (
        <Text style={{ color: colors.error }} accessibilityRole="alert">
          {error}
        </Text>
      ) : data?.items.length === 0 ? (
        <Text>Nenhuma mensalidade emitida.</Text>
      ) : (
        data?.items.map((row) => (
          <View
            key={row.id}
            style={[styles.item, { borderColor: colors.outlineVariant }]}
          >
            <View style={styles.header}>
              <Text variant="titleMedium">
                {currency.format(row.valorCentavos / 100)}
              </Text>
              <Text
                style={{
                  color:
                    row.status === 'atrasado' ? colors.error : colors.primary,
                }}
              >
                {names[row.status]}
              </Text>
            </View>
            <Text variant="bodySmall">
              Vencimento em {row.vencimento.split('-').reverse().join('/')}
            </Text>
            {row.status !== 'pago' ? (
              <Button
                mode="contained"
                style={styles.pay}
                onPress={() => pay(row)}
                disabled={pending.current || waiting}
              >
                Pagar com Mercado Pago
              </Button>
            ) : (
              <Receipt academyId={academyId} id={row.id} />
            )}
          </View>
        ))
      )}
      {!!notice && (
        <Text accessibilityLiveRegion="polite" variant="bodySmall">
          {notice}
        </Text>
      )}
      {data && data.total > 5 && (
        <View style={styles.header}>
          <Button
            disabled={page === 0 || waiting}
            onPress={() => {
              setData(undefined);
              setPage(page - 1);
            }}
          >
            Anterior
          </Button>
          <Text>
            {page + 1} de {Math.ceil(data.total / 5)}
          </Text>
          <Button
            disabled={(page + 1) * 5 >= data.total || waiting}
            onPress={() => {
              setData(undefined);
              setPage(page + 1);
            }}
          >
            Próxima
          </Button>
        </View>
      )}
    </View>
  );
}

function Receipt({ academyId, id }: { academyId: number; id: number }) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<string>();
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setResult(undefined);
    payments(academyId, id, controller.signal)
      .then((history) => {
        if (controller.signal.aborted) return;
        const payment = history.items.find((item) => !item.estornadoEm);
        setResult(
          payment
            ? `${methods[payment.forma]} · ${new Date(payment.pagoEm).toLocaleDateString('pt-BR')}`
            : 'Consulte a recepção para confirmar o pagamento.',
        );
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setResult('Falha ao consultar o pagamento.');
      });
    return () => controller.abort();
  }, [open, academyId, id]);
  return (
    <View>
      <Button compact onPress={() => setOpen(!open)}>
        {open ? 'Ocultar detalhes' : 'Ver pagamento'}
      </Button>
      {open && <Text>{result ?? 'Consultando…'}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 16,
    marginVertical: 12,
    width: '100%',
    gap: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  item: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingVertical: 12,
    gap: 4,
  },
  pay: { marginTop: 8 },
});
