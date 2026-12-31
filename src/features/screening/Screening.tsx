import { useCallback, useRef, useState } from 'react';
import { AppState, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { academyPath, ApiError, request } from '@/src/api/client';
import type { Api } from '@/src/api/types';
import { useStudent } from '@/src/context/StudentContext';
import {
  AppText,
  Button,
  Header,
  Icon,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { RegionPicker, RegionSummary } from './BodyMap';
import type { Answer, Figure, Side } from './regions';

type Step = Api['EtapaTriagem'];
const results = {
  nova: [
    'Nenhuma ficha pendente',
    'Quando o treinador liberar uma ficha no app, ela aparecerá aqui.',
  ],
  expirada: ['Prazo encerrado', 'Peça uma nova ficha ao treinador.'],
  cancelada: ['Ficha cancelada', 'A equipe encerrou esta triagem.'],
  recusada: [
    'Autorização recusada',
    'Se mudar de ideia, peça outra ficha ao treinador.',
  ],
  concluida: ['Ficha enviada', 'O treinador já pode revisar suas respostas.'],
};

function useScreening() {
  const { academy } = useStudent();
  const [step, setStep] = useState<Step>();
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);
  const current = useRef<AbortController | null>(null);
  const load = useCallback(
    async (answer?: Answer) => {
      if (current.current && answer) return;
      current.current?.abort();
      const controller = new AbortController();
      current.current = controller;
      setBusy(true);
      setFailure('');
      try {
        const next = await request<Step>(
          academyPath(academy, '/minha-triagem'),
          {
            signal: controller.signal,
            method: answer ? 'POST' : 'GET',
            body: answer,
          },
        );
        if (!controller.signal.aborted) setStep(next);
      } catch (error) {
        if (controller.signal.aborted) return;
        setStep(undefined);
        setFailure(
          error instanceof ApiError && error.status === 409
            ? 'A ficha mudou. Atualize para continuar.'
            : answer
              ? 'Não foi possível confirmar a resposta. Confira a etapa atual.'
              : 'Não foi possível abrir sua ficha.',
        );
      } finally {
        if (current.current === controller) {
          current.current = null;
          setBusy(false);
        }
      }
    },
    [academy],
  );

  useFocusEffect(
    useCallback(() => {
      void load();
      const listener = AppState.addEventListener('change', (state) => {
        if (state === 'active' && !current.current) void load();
      });
      return () => {
        listener.remove();
        current.current?.abort();
        current.current = null;
      };
    }, [load]),
  );

  function choose(opcao: string, lado?: Side, figura?: Figure) {
    if (!step?.pergunta || busy) return;
    void load({
      pergunta: step.pergunta.id,
      opcao,
      versao: step.versao,
      lado,
      figura,
    });
  }
  return { step, failure, busy, choose, retry: () => void load() };
}

export default function Screening() {
  const router = useRouter();
  const { name } = useStudent();
  const c = useColors();
  const { step, failure, busy, choose, retry } = useScreening();
  const [movingMap, setMovingMap] = useState(false);
  const question = step?.pergunta;
  const done =
    step && step.estado !== 'aberta' ? results[step.estado] : undefined;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen key={step?.versao} scrollEnabled={!movingMap}>
      <Header title="Triagem de treino" onBack={back} />
      {failure ? (
        <State title={failure} onRetry={retry} />
      ) : done ? (
        <View style={{ gap: 14, paddingVertical: 32, alignItems: 'center' }}>
          <Icon
            name={
              step?.estado === 'concluida'
                ? 'solar:check-circle-bold-duotone'
                : 'solar:clipboard-check-bold-duotone'
            }
            size={56}
            color={c.primary}
          />
          <AppText weight="bold" size={22} accessibilityRole="header">
            {done[0]}
          </AppText>
          <AppText color={c.sub} style={{ textAlign: 'center' }}>
            {done[1]}
          </AppText>
          <Button
            title="Voltar"
            onPress={back}
            style={{ alignSelf: 'stretch', marginTop: 12 }}
          />
        </View>
      ) : question ? (
        <View style={{ gap: 16 }} accessibilityState={{ busy }}>
          <AppText color={c.primary} weight="semibold">
            {name}
          </AppText>
          <AppText
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            size={question.id === 'consentimento' ? 19 : 22}
            weight="bold"
          >
            {question.texto}
          </AppText>
          {question.ponto && (
            <RegionSummary
              point={question.ponto}
              figure={question.figura ?? 'masculino'}
            />
          )}
          {question.id.startsWith('regiao') ? (
            <RegionPicker
              onMoving={setMovingMap}
              disabled={busy}
              question={question}
              onSelect={choose}
            />
          ) : (
            <View style={{ gap: 10 }}>
              {question.opcoes.map(({ valor, rotulo }) => (
                <Button
                  key={valor}
                  title={rotulo}
                  variant={
                    question.id === 'consentimento' && valor === 'sim'
                      ? 'primary'
                      : 'secondary'
                  }
                  disabled={busy}
                  onPress={() => choose(valor)}
                />
              ))}
            </View>
          )}
          {busy && (
            <AppText accessibilityLiveRegion="polite" color={c.sub}>
              Salvando…
            </AppText>
          )}
        </View>
      ) : step ? (
        <State title="Atualize para conferir a ficha." onRetry={retry} />
      ) : (
        <State title="Abrindo ficha" loading />
      )}
    </Screen>
  );
}
