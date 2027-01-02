import { useCallback, useRef, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  StyleSheet,
  Pressable,
  Alert,
  Platform,
  type ScrollViewInstance,
} from 'react-native';
import {
  AppText,
  Button,
  Card,
  Header,
  Icon,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { useStudent } from '@/src/context/StudentContext';
import { useProfile } from '@/src/context/ProfileContext';
import {
  changeBooking,
  classWait,
  enterWait,
  leaveWait,
  loadClasses,
} from '@/src/services/api';
import { hour } from './dates';
import { useResource } from './useResource';
import { Evaluations } from './Evaluations';
import {
  classAction,
  mayAct,
  visibleSection,
  type AgendaSection,
} from './rules';

export function Agenda() {
  const { canTrain, status, academy, student } = useStudent();
  const scroll = useRef<ScrollViewInstance>(null);
  const router = useRouter();
  const { section: requested } = useLocalSearchParams<{ section?: string }>();
  const { profile } = useProfile();
  const [choice, setChoice] = useState<{
    requested?: string;
    tab: AgendaSection;
  }>();
  const showClasses = profile?.privacy.showClasses ?? true;
  const showEvaluation = profile?.privacy.showEvaluation ?? true;
  const preferred = choice?.requested === requested ? choice?.tab : undefined;
  const wanted =
    preferred ?? (requested === 'evaluations' ? 'avaliacoes' : 'aulas');
  const section = visibleSection(wanted, showClasses, showEvaluation);
  const colors = useColors();
  return (
    <Screen scrollRef={scroll}>
      <Header title="Agenda" />
      {section && !canTrain && (
        <Card>
          <AppText weight="bold">{status}</AppText>
          <AppText color={colors.sub}>
            Novas reservas indisponíveis. Você pode cancelar as existentes.
          </AppText>
          <Button
            title="Ver mensalidades"
            variant="ghost"
            onPress={() => router.push('/billing')}
          />
        </Card>
      )}
      {(showClasses || showEvaluation) && (
        <View style={styles.tabs}>
          {(['aulas', 'avaliacoes'] as const)
            .filter((tab) => (tab === 'aulas' ? showClasses : showEvaluation))
            .map((tab) => (
              <Pressable
                key={tab}
                accessibilityRole="tab"
                accessibilityState={{ selected: section === tab }}
                onPress={() => setChoice({ requested, tab })}
                style={[
                  styles.tab,
                  {
                    backgroundColor:
                      section === tab ? colors.soft : colors.muted,
                  },
                ]}
              >
                <AppText
                  weight="semibold"
                  color={section === tab ? colors.primary : colors.sub}
                >
                  {tab === 'aulas' ? 'Aulas' : 'Avaliações'}
                </AppText>
              </Pressable>
            ))}
        </View>
      )}
      {section ? (
        section === 'aulas' ? (
          <Classes />
        ) : (
          <Evaluations
            key={academy + ':' + student}
            showResult={() =>
              scroll.current?.scrollTo({ y: 0, animated: false })
            }
          />
        )
      ) : (
        <State
          title="Agenda oculta"
          message="Ative aulas ou avaliações nas configurações do perfil."
        />
      )}
    </Screen>
  );
}

function Classes() {
  const { academy, student, timezone, canTrain } = useStudent();
  const colors = useColors();
  const [busy, setBusy] = useState<number>();
  const [actionError, setActionError] = useState<string>();
  const [filter, setFilter] = useState<'all' | 'mine'>('all');
  const load = useCallback(
    async (signal: AbortSignal) => {
      const rows = await loadClasses(
        { id: academy, studentId: student },
        signal,
      );
      const now = Date.now();
      const classes = rows.filter(
        (c) =>
          Date.parse(c.end) > now &&
          !['cancelled', 'completed'].includes(c.status),
      );
      const waiting = await Promise.all(
        classes
          .filter(
            (c) =>
              !c.reservation &&
              c.bookingsCount >= c.capacity &&
              ['scheduled', 'confirmed'].includes(c.status),
          )
          .map(
            async (c) =>
              [c.id, await classWait(academy, c.id, signal)] as const,
          ),
      );
      return { classes, waiting: new Map(waiting) };
    },
    [academy, student],
  );
  const resource = useResource(load);
  const items =
    resource.data?.classes.filter(
      (c) =>
        filter === 'all' ||
        !!c.reservation ||
        !!resource.data?.waiting.get(c.id),
    ) ?? [];
  async function act(id: number, action: () => Promise<unknown>) {
    if (busy !== undefined) return;
    setBusy(id);
    setActionError(undefined);
    try {
      await action();
    } catch (e) {
      setActionError(
        e instanceof Error ? e.message : 'Não foi possível alterar a aula.',
      );
    } finally {
      await resource.refresh();
      setBusy(undefined);
    }
  }
  function confirm(title: string, action: () => void) {
    if (Platform.OS === 'web') {
      if (globalThis.confirm(title + '?')) action();
      return;
    }
    Alert.alert(title + '?', undefined, [
      { text: 'Voltar', style: 'cancel' },
      { text: 'Confirmar', onPress: action },
    ]);
  }
  return (
    <View style={styles.stack}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <AppText weight="bold" size={18}>
          Próximas aulas
        </AppText>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: filter === 'mine' }}
          onPress={() => setFilter(filter === 'mine' ? 'all' : 'mine')}
          style={{
            minHeight: 44,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 7,
          }}
        >
          <View
            style={{
              width: 16,
              height: 16,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 5,
              backgroundColor:
                filter === 'mine' ? colors.primary : colors.surface,
              borderColor: filter === 'mine' ? colors.primary : colors.sub,
              borderWidth: 1,
            }}
          >
            {filter === 'mine' && (
              <Icon name="eva:checkmark-fill" size={14} color="#fff" />
            )}
          </View>
          <AppText size={13} weight="medium" color={colors.sub}>
            Só minhas
          </AppText>
        </Pressable>
      </View>
      {actionError && <AppText color={colors.danger}>{actionError}</AppText>}
      {resource.error && (
        <State
          title="Falha ao carregar aulas"
          message={resource.error}
          onRetry={() => void resource.refresh()}
        />
      )}
      {!resource.data && resource.loading && (
        <State title="Carregando aulas" loading />
      )}
      {resource.data && !items.length && (
        <State
          title={
            filter === 'mine'
              ? 'Nenhuma reserva ou fila'
              : 'Nenhuma aula disponível'
          }
        />
      )}
      {items.map((item) => {
        const wait = resource.data?.waiting.get(item.id);
        const full = item.bookingsCount >= item.capacity;
        const kind = classAction(!!item.reservation, !!wait, full);
        const canChange = mayAct(
          kind,
          canTrain,
          item.status,
          !!item.reservation?.presenca,
        );
        const title = {
          cancel: 'Cancelar reserva',
          leave: 'Sair da fila',
          enter: 'Entrar na fila',
          book: 'Reservar vaga',
        }[kind];
        const action = () =>
          item.reservation
            ? changeBooking({ id: academy, studentId: student }, item)
            : wait
              ? leaveWait(academy, item.id, wait.id)
              : full
                ? enterWait(academy, item.id)
                : changeBooking({ id: academy, studentId: student }, item);
        const date = new Date(item.start);
        const day = new Intl.DateTimeFormat('pt-BR', {
          timeZone: timezone,
          day: '2-digit',
        }).format(date);
        const month = new Intl.DateTimeFormat('pt-BR', {
          timeZone: timezone,
          month: 'short',
        })
          .format(date)
          .replace('.', '')
          .toUpperCase();
        return (
          <Card key={item.id} style={styles.card}>
            <View style={styles.tabs}>
              <View style={[styles.date, { backgroundColor: colors.soft }]}>
                <AppText weight="bold" size={20} color={colors.primary}>
                  {day}
                </AppText>
                <AppText weight="semibold" size={11} color={colors.primary}>
                  {month}
                </AppText>
              </View>
              <View style={styles.title}>
                <AppText size={20} weight="bold">
                  {item.name}
                </AppText>
                <AppText color={colors.sub} size={13}>
                  {hour(item.start, timezone)}
                </AppText>
              </View>
            </View>
            <AppText color={colors.sub}>
              {item.location} · {item.trainer}
            </AppText>
            <AppText color={colors.sub}>
              {wait
                ? 'Sua posição na fila: ' + wait.ordem
                : item.reservation
                  ? 'Vaga reservada'
                  : full
                    ? 'Aula lotada'
                    : item.capacity - item.bookingsCount === 1
                      ? '1 vaga disponível'
                      : item.capacity -
                        item.bookingsCount +
                        ' vagas disponíveis'}
            </AppText>
            {item.reservation?.presenca ? (
              <AppText color={colors.success}>Presença confirmada</AppText>
            ) : (
              <Button
                title={title}
                variant={item.reservation || wait ? 'secondary' : 'primary'}
                loading={busy === item.id}
                disabled={!canChange || busy !== undefined}
                onPress={() => confirm(title, () => void act(item.id, action))}
              />
            )}
          </Card>
        );
      })}
      <Button
        title="Atualizar aulas"
        variant="ghost"
        onPress={() => void resource.refresh()}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  tab: { borderRadius: 24, paddingHorizontal: 18, paddingVertical: 12 },
  stack: { gap: 12 },
  card: { gap: 8 },
  date: {
    minWidth: 54,
    minHeight: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, justifyContent: 'center' },
});
