import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { request } from '@/src/api/client';
import type { Api } from '@/src/api/types';
import { AppText, Button, useColors } from '@/src/ui';

export function DeletionRequest() {
  const c = useColors();
  const [open, setOpen] = useState(false);
  const [record, setRecord] = useState<Api['PedidoExclusao']>();
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);

  async function check(body?: Api['AcaoExclusao']) {
    if (active.current) return;
    const job = new AbortController();
    active.current = job;
    setBusy(true);
    setNotice('');
    setOpen(true);
    try {
      const result = await request<Api['PedidoExclusao']>('/me/exclusao', {
        method: body ? 'POST' : 'GET',
        body,
        signal: job.signal,
      });
      if (job.signal.aborted) return;
      setRecord(result);
      if (body?.acao === 'cancelar' && result.estado === 'sem_pedido') {
        setNotice('Não há pedido pendente.');
        setOpen(false);
      }
    } catch {
      if (!job.signal.aborted) {
        setRecord(undefined);
        setNotice('Não foi possível confirmar a situação do pedido.');
      }
    } finally {
      active.current = null;
      if (!job.signal.aborted) setBusy(false);
    }
  }
  return (
    <View style={{ gap: 10 }}>
      {!!notice && (
        <AppText accessibilityLiveRegion="polite" color={c.sub}>
          {notice}
        </AppText>
      )}
      {!open ? (
        <Button
          title={
            record?.estado === 'pendente'
              ? 'Consultar pedido de exclusão'
              : 'Solicitar exclusão da conta'
          }
          variant="ghost"
          onPress={() => void check()}
        />
      ) : (
        <>
          {record?.estado === 'pendente' ? (
            <>
              <AppText weight="bold" accessibilityLiveRegion="polite">
                Pedido #{record.protocolo} em análise
              </AppText>
              <AppText color={c.sub}>
                Sua conta continua ativa até a análise da equipe TreinOPP.
              </AppText>
              <Button
                title="Cancelar pedido de exclusão"
                loading={busy}
                variant="secondary"
                onPress={() =>
                  void check({ acao: 'cancelar', protocolo: record.protocolo })
                }
              />
            </>
          ) : record?.estado === 'sem_pedido' ? (
            <>
              <AppText weight="bold">
                Solicitar exclusão da conta TreinOPP?
              </AppText>
              <AppText color={c.sub}>
                O pedido vale para todos os seus espaços. A equipe analisará a
                exclusão da conta e dos dados vinculados. Você pode cancelar
                enquanto estiver pendente.
              </AppText>
              <Button
                title="Confirmar solicitação"
                variant="danger"
                loading={busy}
                onPress={() => void check({ acao: 'solicitar' })}
              />
            </>
          ) : (
            <Button
              title="Consultar pedido"
              loading={busy}
              onPress={() => void check()}
            />
          )}
          <Button
            title="Voltar"
            variant="ghost"
            disabled={busy}
            onPress={() => setOpen(false)}
          />
        </>
      )}
    </View>
  );
}
