import { useCallback, useRef, useState, useEffect } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useStudent } from '@/src/context/StudentContext';
import {
  AppText,
  Button,
  Card,
  Header,
  Icon,
  IconButton,
  Screen,
  State,
  useColors,
  ExerciseImage,
} from '@/src/ui';
import { SetEntry, MoveKitCredit } from '@/src/components/SetEntry';
import VideoPlayer from '@/components/VideoPlayer';
import {
  finish,
  workoutDetails,
  workoutPage,
  type Workout,
} from '@/src/services/workouts';
import {
  clockLabel,
  currentTime,
  keepRest,
  nextExercise,
  secondsLeft,
  workoutId,
} from './session';

export default function WorkoutsScreen() {
  const { academy, student, canTrain } = useStudent();
  return <WorkoutsContent key={`${academy}:${student}:${canTrain}`} />;
}

function WorkoutsContent() {
  const { academy, student, canTrain, status } = useStudent();
  const router = useRouter();
  const { workout } = useLocalSearchParams<{ workout?: string }>();
  const [items, setItems] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [active, setActive] = useState<{ id: number; index: number } | null>(
    null,
  );
  const [finished, setFinished] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const finishing = useRef(false);
  const [actionError, setActionError] = useState('');
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [instructions, setInstructions] = useState(false);
  const [video, setVideo] = useState(false);
  const request = useRef<AbortController | null>(null);

  const load = useCallback(
    async (index = 0) => {
      request.current?.abort();
      const controller = new AbortController();
      request.current = controller;
      setLoading(true);
      setError('');
      try {
        const result = await workoutPage(
          academy,
          student,
          index,
          controller.signal,
        );
        if (controller.signal.aborted) return;
        const visible = canTrain
          ? result.items
          : result.items.filter((item) => item.completed);
        setItems((prev) =>
          index === 0
            ? visible
            : [
                ...prev,
                ...visible.filter(
                  (item) => !prev.some((p) => p.id === item.id),
                ),
              ],
        );
        setPage(index);
        setTotal(result.total);
        return visible;
      } catch {
        if (!controller.signal.aborted)
          setError('Não foi possível carregar os treinos.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    },
    [academy, student, canTrain],
  );

  useFocusEffect(
    useCallback(() => {
      const controller = new AbortController();
      void (async () => {
        const list = await load();
        const id = workoutId(workout);
        if (controller.signal.aborted || id === null) return;
        try {
          const item =
            list?.find((row) => row.id === id) ??
            (await workoutDetails(academy, id, controller.signal));
          if (
            controller.signal.aborted ||
            item.alunoId !== student ||
            (!canTrain && !item.completed)
          )
            return;
          setItems((prev) => [item, ...prev.filter((w) => w.id !== item.id)]);
          const index = nextExercise(item.exercises);
          if (item.exercises.length)
            setActive({ id: item.id, index: Math.max(0, index) });
        } catch {
          if (!controller.signal.aborted)
            setActionError('Não foi possível abrir o treino solicitado.');
        }
      })();
      return () => {
        controller.abort();
        request.current?.abort();
      };
    }, [load, academy, student, workout, canTrain]),
  );

  useEffect(() => {
    if (!deadline) return;
    const timer = setInterval(() => {
      const time = currentTime();
      setNow(time);
      if (time >= deadline) setDeadline(null);
    }, 250);
    return () => clearInterval(timer);
  }, [deadline]);

  const current = items.find((item) => item.id === active?.id);
  const exercise = active ? current?.exercises[active.index] : undefined;
  function close() {
    setActive(null);
    setDeadline(null);
    if (workout) router.setParams({ workout: undefined });
  }
  function open(
    item: Workout,
    index = Math.max(0, nextExercise(item.exercises)),
  ) {
    setActionError('');
    setInstructions(false);
    setVideo(false);
    if (!keepRest(active?.id, item.id)) setDeadline(null);
    setActive({ id: item.id, index });
  }
  async function refreshItem(id: number) {
    const updated = await workoutDetails(academy, id);
    if (updated.alunoId !== student) throw new Error('Treino indisponível.');
    setItems((prev) => prev.map((item) => (item.id === id ? updated : item)));
    return updated;
  }
  async function saved() {
    if (!current || !exercise) return;
    if (exercise.restSeconds > 0) {
      const time = currentTime();
      setNow(time);
      setDeadline(time + exercise.restSeconds * 1000);
    }
    const updated = await refreshItem(current.id);
    const next = nextExercise(updated.exercises);
    if (next >= 0 && next !== active?.index) {
      setActive({ id: updated.id, index: next });
      setInstructions(false);
      setVideo(false);
    }
  }
  async function conclude(id: number) {
    if (!canTrain || finishing.current) return;
    finishing.current = true;
    setBusy(true);
    setActionError('');
    try {
      await finish(academy, id);
      await refreshItem(id);
      setFinished(id);
      close();
    } catch {
      setActionError(
        'Não foi possível concluir. Confira as séries e tente novamente.',
      );
    } finally {
      finishing.current = false;
      setBusy(false);
    }
  }
  const colors = useColors();
  return (
    <>
      <Screen
        refreshing={loading && items.length > 0}
        onRefresh={() => void load()}
      >
        <Header title="Treinos" />
        {finished && (
          <Card style={{ backgroundColor: colors.soft, gap: 8 }}>
            <View style={styles.row}>
              <Icon name="solar:check-circle-bold" color={colors.success} />
              <AppText weight="bold" size={17} style={{ flex: 1 }}>
                Treino concluído!
              </AppText>
              <IconButton
                name="solar:close-linear"
                label="Dispensar"
                onPress={() => setFinished(undefined)}
              />
            </View>
            <Button
              title="Criar arte e compartilhar"
              onPress={() =>
                router.push({
                  pathname: '/share',
                  params: { workout: String(finished) },
                })
              }
            />
          </Card>
        )}
        {!canTrain && (
          <Card>
            <AppText weight="bold">{status}</AppText>
            <AppText color={colors.sub}>
              Novos treinos indisponíveis. Seu histórico continua aqui.
            </AppText>
            <Button
              title="Ver mensalidades"
              variant="ghost"
              onPress={() => router.push('/billing')}
            />
          </Card>
        )}
        {!!actionError && !active && (
          <AppText color={colors.danger} accessibilityRole="alert">
            {actionError}
          </AppText>
        )}
        {loading && !items.length ? (
          <State title="Carregando treinos" loading />
        ) : error ? (
          <State
            title="Falha ao carregar"
            message={error}
            onRetry={() => void load()}
          />
        ) : !items.length ? (
          !canTrain ? null : (
            <State
              title="Nenhum treino disponível"
              message="Seu treino aparecerá aqui quando for atribuído."
            />
          )
        ) : (
          items.map((item) => {
            const count = item.exercises.reduce((sum, e) => sum + e.sets, 0);
            const done = item.exercises.reduce(
              (sum, e) => sum + e.done.length,
              0,
            );
            return (
              <Card key={item.id} style={styles.gap}>
                <View style={styles.row}>
                  <View
                    style={[styles.symbol, { backgroundColor: colors.soft }]}
                  >
                    <Icon
                      name="solar:dumbbell-large-linear"
                      size={24}
                      color={colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText size={20} weight="bold">
                      {item.name}
                    </AppText>
                    <AppText size={13} color={colors.sub}>
                      {item.focus}
                    </AppText>
                  </View>
                </View>
                <AppText size={14} color={colors.sub}>
                  {item.exercises.length}{' '}
                  {item.exercises.length === 1 ? 'exercício' : 'exercícios'} ·{' '}
                  {done} de {count} {count === 1 ? 'série' : 'séries'}
                </AppText>
                <View style={[styles.track, { backgroundColor: colors.muted }]}>
                  <View
                    style={[
                      styles.fill,
                      {
                        backgroundColor: colors.primary,
                        width:
                          (count ? Math.min(100, (done / count) * 100) : 0) +
                          '%',
                      },
                    ]}
                  />
                </View>
                <Button
                  title={
                    item.completed
                      ? 'Ver treino concluído'
                      : !canTrain
                        ? 'Consultar treino'
                        : done
                          ? 'Continuar treino'
                          : 'Iniciar treino'
                  }
                  onPress={() => open(item)}
                  disabled={!item.exercises.length}
                  icon={
                    item.completed || !canTrain
                      ? 'solar:eye-bold'
                      : 'solar:play-circle-linear'
                  }
                />
                {item.completed && item.id !== finished && (
                  <Button
                    title="Compartilhar treino"
                    variant="ghost"
                    icon="solar:upload-bold"
                    onPress={() =>
                      router.push({
                        pathname: '/share',
                        params: { workout: String(item.id) },
                      })
                    }
                  />
                )}
              </Card>
            );
          })
        )}
        {total > (page + 1) * 5 && (
          <Button
            title="Treinos anteriores"
            variant="secondary"
            disabled={loading}
            onPress={() => void load(page + 1)}
          />
        )}
      </Screen>
      <Modal
        visible={!!active && !!current && !!exercise}
        animationType="slide"
        onRequestClose={() => {
          if (!saving && !busy) close();
        }}
      >
        {current && exercise && active && (
          <View style={[styles.modal, { backgroundColor: colors.bg }]}>
            <Screen scroll={false}>
              <View style={styles.row}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Fechar treino"
                  disabled={saving || busy}
                  onPress={close}
                  style={styles.back}
                >
                  <Icon
                    name="solar:alt-arrow-left-linear"
                    size={24}
                    color={colors.text}
                  />
                </Pressable>
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <AppText weight="semibold">{current.name}</AppText>
                </View>
                <AppText size={13} color={colors.sub}>
                  {active.index + 1} de {current.exercises.length}
                </AppText>
              </View>
              <View style={styles.row}>
                {current.exercises.map((e, i) => (
                  <Pressable
                    key={e.id}
                    accessibilityRole="button"
                    hitSlop={{ top: 14, bottom: 14 }}
                    accessibilityState={{ selected: i === active.index }}
                    disabled={saving || busy}
                    accessibilityLabel={'Exercício ' + (i + 1) + ': ' + e.name}
                    onPress={() => open(current, i)}
                    style={[
                      styles.segment,
                      {
                        backgroundColor:
                          i <= active.index ? colors.primary : colors.line,
                      },
                    ]}
                  />
                ))}
              </View>
              <SetEntry
                key={exercise.id + ':' + String(exercise.next)}
                gym={academy}
                item={exercise}
                disabled={!canTrain || current.completed}
                onChange={saved}
                onPendingChange={setSaving}
                onConflict={() => refreshItem(current.id).then(() => undefined)}
                footer={
                  <>
                    {current.exercises.every((e) => e.next === undefined) &&
                      !current.completed && (
                        <Button
                          title="Concluir treino"
                          loading={busy}
                          disabled={!canTrain || busy}
                          onPress={() => void conclude(current.id)}
                        />
                      )}
                    {active.index < current.exercises.length - 1 && (
                      <Button
                        title={
                          'Depois · ' +
                          current.exercises[active.index + 1].name +
                          ' ›'
                        }
                        variant="ghost"
                        disabled={saving || busy}
                        onPress={() => open(current, active.index + 1)}
                      />
                    )}
                    {active.index > 0 && (
                      <Button
                        title="Exercício anterior"
                        variant="ghost"
                        disabled={saving || busy}
                        onPress={() => open(current, active.index - 1)}
                      />
                    )}
                  </>
                }
              >
                <View style={{ gap: 3 }}>
                  <AppText size={26} weight="bold">
                    {exercise.name}
                  </AppText>
                  {!!exercise.muscle && (
                    <AppText size={14} color={colors.sub}>
                      {exercise.muscle}
                    </AppText>
                  )}
                </View>
                <ExerciseImage
                  name={exercise.name}
                  moveId={exercise.movekit?.id}
                  size={210}
                />
                <View style={styles.row}>
                  <Icon
                    name="solar:clock-circle-bold-duotone"
                    size={18}
                    color={colors.sub}
                  />
                  <View style={{ flex: 1 }}>
                    <AppText size={14} color={colors.sub}>
                      Descanso de {exercise.restSeconds} s
                    </AppText>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    hitSlop={10}
                    accessibilityState={{ expanded: instructions }}
                    onPress={() => setInstructions((v) => !v)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <AppText size={13} color={colors.primary} weight="semibold">
                      {instructions ? 'Ocultar instruções' : 'Ver instruções'}
                    </AppText>
                    <Icon
                      size={15}
                      name={
                        instructions
                          ? 'solar:alt-arrow-down-linear'
                          : 'solar:alt-arrow-right-linear'
                      }
                      color={colors.primary}
                    />
                  </Pressable>
                </View>
                {instructions && (
                  <Card style={styles.gap}>
                    {!!current.instructions && (
                      <AppText weight="semibold">
                        {current.instructions}
                      </AppText>
                    )}
                    {exercise.instructions.filter(Boolean).map((line, i) => (
                      <AppText key={i}>{line}</AppText>
                    ))}
                    {exercise.tips.filter(Boolean).map((line, i) => (
                      <AppText key={i} color={colors.sub} size={14}>
                        {line}
                      </AppText>
                    ))}
                    {!current.instructions &&
                      !exercise.instructions.some(Boolean) &&
                      !exercise.tips.some(Boolean) && (
                        <AppText color={colors.sub}>
                          Sem instruções adicionais.
                        </AppText>
                      )}
                    {exercise.movekit && <MoveKitCredit />}
                  </Card>
                )}
                {exercise.videoId && (
                  <Button
                    title={video ? 'Ocultar vídeo' : 'Assistir vídeo'}
                    variant="secondary"
                    onPress={() => setVideo((v) => !v)}
                  />
                )}
                {!!video && !!exercise.videoId && (
                  <VideoPlayer
                    academyId={Number(academy)}
                    fileId={exercise.videoId}
                    style={{ width: '100%', height: 210 }}
                  />
                )}
                <View
                  style={[styles.divider, { backgroundColor: colors.line }]}
                />
                {deadline && (
                  <Card style={styles.gap}>
                    <AppText weight="semibold">
                      Descanso · {clockLabel(secondsLeft(deadline, now))}
                    </AppText>
                    <Button
                      title="Pular descanso"
                      variant="ghost"
                      onPress={() => setDeadline(null)}
                    />
                  </Card>
                )}
                {!!actionError && (
                  <AppText color={colors.danger} accessibilityRole="alert">
                    {actionError}
                  </AppText>
                )}
              </SetEntry>
            </Screen>
          </View>
        )}
      </Modal>
    </>
  );
}
const styles = StyleSheet.create({
  gap: { gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  symbol: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: { height: 5, borderRadius: 5, overflow: 'hidden' },
  fill: { height: 5, borderRadius: 5 },
  modal: { flex: 1 },
  back: { minWidth: 44, minHeight: 44, justifyContent: 'center' },
  segment: { height: 4, borderRadius: 4, flex: 1 },
  divider: { height: 1 },
});
