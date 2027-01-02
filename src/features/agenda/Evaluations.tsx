import { useCallback, useRef, useState } from 'react';
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { Avatar } from '@/src/components/Avatar';
import { useStudent } from '@/src/context/StudentContext';
import {
  cancel,
  evaluationSchedule,
  evaluationTrainers,
  type Schedule,
  type Trainer,
} from '@/src/services/schedule';
import { AppText, Button, Card, Icon, State, useColors } from '@/src/ui';
import { hour } from './dates';
import { EvaluationBooking } from './EvaluationBooking';
import { TrainerDirectory } from './TrainerDirectory';
import { useResource } from './useResource';

type Booking = { trainer: Trainer; editing?: Schedule };

function timeOf(event: Schedule, timezone: string) {
  const date = new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: timezone,
  }).format(new Date(event.date));
  return (
    date +
    ' · ' +
    hour(event.date, timezone) +
    ' às ' +
    hour(event.end, timezone)
  );
}

function Appointment({
  event,
  trainer,
  disabled,
  pending,
  reschedule,
  remove,
}: {
  event: Schedule;
  trainer?: Trainer;
  disabled: boolean;
  pending: boolean;
  reschedule: () => void;
  remove: () => void;
}) {
  const { timezone, canTrain } = useStudent();
  const c = useColors();
  const booked = event.status === 'booked';
  const name = trainer?.name ?? 'Avaliação física';
  return (
    <Card
      style={[
        styles.card,
        booked && { backgroundColor: c.soft, borderColor: c.soft },
      ]}
    >
      <View style={styles.row}>
        <Avatar name={name} photo={trainer?.photo} size={booked ? 52 : 40} />
        <View style={{ flex: 1, gap: 3 }}>
          <AppText
            size={13}
            weight="semibold"
            color={booked ? c.primary : c.sub}
          >
            {booked
              ? 'Avaliação agendada'
              : event.status === 'cancelled'
                ? 'Cancelada'
                : 'Realizada'}
          </AppText>
          <AppText size={17} weight="bold">
            {name}
          </AppText>
        </View>
      </View>
      <View style={{ gap: 6 }}>
        <View style={styles.line}>
          <Icon name="solar:calendar-bold-duotone" size={18} color={c.sub} />
          <AppText weight="medium" style={{ flex: 1 }}>
            {timeOf(event, timezone)}
          </AppText>
        </View>
        <View style={styles.line}>
          <Icon name="solar:map-point-bold-duotone" size={18} color={c.sub} />
          <AppText color={c.sub} style={{ flex: 1 }}>
            {event.location}
          </AppText>
        </View>
      </View>
      {booked && (
        <View style={styles.actions}>
          {canTrain && trainer && trainer.weekdays?.length !== 0 && (
            <Button
              title="Remarcar"
              variant="secondary"
              icon="solar:pen-2-linear"
              disabled={disabled}
              onPress={reschedule}
              style={{ backgroundColor: c.surface, borderColor: c.surface }}
            />
          )}
          <Button
            title="Cancelar"
            accessibilityHint="Pede confirmação para cancelar a avaliação"
            variant="ghost"
            foreground={c.danger}
            disabled={disabled}
            loading={pending}
            onPress={remove}
          />
        </View>
      )}
    </Card>
  );
}

export function Evaluations({ showResult }: { showResult: () => void }) {
  const { academy, student, timezone, canTrain } = useStudent();
  const c = useColors();
  const loadEvents = useCallback(
    (signal: AbortSignal) => evaluationSchedule(academy, student, signal),
    [academy, student],
  );
  const loadTrainers = useCallback(
    (signal: AbortSignal) => evaluationTrainers(academy, signal),
    [academy],
  );
  const schedule = useResource(loadEvents);
  const trainers = useResource(loadTrainers);
  const [booking, setBooking] = useState<Booking>();
  const [history, setHistory] = useState(false);
  const [pending, setPending] = useState<number>();
  const cancelling = useRef(false);
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const events = schedule.data?.events ?? [];
  const upcoming = events
    .filter((e) => e.status === 'booked')
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  const past = events
    .filter((e) => e.status !== 'booked')
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  const team = new Map(trainers.data?.map((t) => [t.id, t]));
  function begin(trainer: Trainer, editing?: Schedule) {
    if (!canTrain || cancelling.current) return;
    Keyboard.dismiss();
    setNotice(undefined);
    setError(undefined);
    setBooking({ trainer, editing });
  }
  async function remove(event: Schedule) {
    if (cancelling.current) return;
    cancelling.current = true;
    setPending(event.id);
    setNotice(undefined);
    setError(undefined);
    try {
      await cancel(academy, event.id);
      setNotice('Avaliação cancelada.');
      showResult();
      await schedule.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não foi possível cancelar.');
    } finally {
      cancelling.current = false;
      setPending(undefined);
    }
  }
  function confirmCancel(event: Schedule) {
    const summary = [team.get(event.trainerId)?.name, timeOf(event, timezone)]
      .filter(Boolean)
      .join('\n');
    if (Platform.OS === 'web') {
      if (globalThis.confirm('Cancelar avaliação?\n' + summary))
        void remove(event);
      return;
    }
    Alert.alert('Cancelar avaliação?', summary, [
      { text: 'Manter', style: 'cancel' },
      {
        text: 'Cancelar avaliação',
        style: 'destructive',
        onPress: () => void remove(event),
      },
    ]);
  }
  function appointment(event: Schedule) {
    const trainer = team.get(event.trainerId);
    return (
      <Appointment
        key={event.id}
        event={event}
        trainer={trainer}
        disabled={pending !== undefined || schedule.loading}
        pending={pending === event.id}
        reschedule={() => trainer && begin(trainer, event)}
        remove={() => confirmCancel(event)}
      />
    );
  }
  return (
    <View style={styles.stack}>
      {!!error && (
        <AppText accessibilityRole="alert" color={c.danger}>
          {error}
        </AppText>
      )}
      {!!notice && (
        <AppText
          weight="semibold"
          accessibilityLiveRegion="polite"
          color={c.success}
        >
          {notice}
        </AppText>
      )}
      {schedule.loading && !schedule.data && (
        <State title="Carregando avaliações" loading />
      )}
      {schedule.error && (
        <State
          title="Falha ao carregar avaliações"
          message={schedule.error}
          onRetry={() => void schedule.refresh()}
        />
      )}
      {!schedule.error && upcoming.map(appointment)}
      {trainers.error && (
        <State
          title="Falha ao carregar profissionais"
          message={trainers.error}
          onRetry={() => void trainers.refresh()}
        />
      )}
      {canTrain && trainers.loading && !trainers.data && (
        <State title="Buscando profissionais" loading />
      )}
      {canTrain && trainers.data && !trainers.error && (
        <TrainerDirectory trainers={trainers.data} choose={begin} />
      )}
      {!canTrain && !schedule.loading && !schedule.error && !events.length && (
        <State title="Nenhuma avaliação agendada" />
      )}
      {!!past.length && (
        <View style={{ gap: 12 }}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: history }}
            onPress={() => setHistory(!history)}
            style={[styles.history, { borderTopColor: c.line }]}
          >
            <AppText weight="semibold" style={{ flex: 1 }}>
              Histórico de avaliações ({past.length})
            </AppText>
            <Icon
              name={
                history
                  ? 'eva:arrow-ios-upward-fill'
                  : 'eva:arrow-ios-downward-fill'
              }
              color={c.sub}
              size={20}
            />
          </Pressable>
          {history && past.map(appointment)}
        </View>
      )}
      {booking && canTrain && (
        <EvaluationBooking
          {...booking}
          close={() => setBooking(undefined)}
          onSaved={() => {
            setNotice(
              booking.editing
                ? 'Avaliação remarcada.'
                : 'Avaliação confirmada.',
            );
            setBooking(undefined);
            showResult();
            void schedule.refresh();
          }}
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  stack: { gap: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  history: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    borderTopWidth: 1,
    gap: 8,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 14,
  },
  card: { gap: 14 },
});
