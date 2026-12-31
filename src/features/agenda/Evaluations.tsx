import { useCallback, useState } from 'react';
import { Alert, Platform, StyleSheet, View, ScrollView } from 'react-native';
import { AppText, Button, Card, State, useColors } from '@/src/ui';
import { useStudent } from '@/src/context/StudentContext';
import {
  availableSlots,
  book,
  cancel,
  evaluationSchedule,
  evaluationTrainers,
  type Schedule,
  type Slot,
} from '@/src/services/schedule';
import { hour, upcomingDates } from './dates';
import { useResource } from './useResource';

export function Evaluations() {
  const { academy, student, timezone, canTrain } = useStudent();
  const colors = useColors();
  const load = useCallback(
    async (signal: AbortSignal) => {
      const [schedule, trainers] = await Promise.all([
        evaluationSchedule(academy, student, signal),
        evaluationTrainers(academy, signal),
      ]);
      return { events: schedule.events, trainers };
    },
    [academy, student],
  );
  const resource = useResource(load);
  const [editing, setEditing] = useState<Schedule | null>(null);
  const [choosing, setChoosing] = useState(false);
  const [trainer, setTrainer] = useState<number>();
  const [day, setDay] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const slotLoad = useCallback(
    (signal: AbortSignal) =>
      trainer && day
        ? availableSlots(academy, trainer, day, signal)
        : Promise.resolve([]),
    [academy, trainer, day],
  );
  const slots = useResource(slotLoad);
  const dates = upcomingDates(timezone);
  function begin(event?: Schedule) {
    setEditing(event ?? null);
    setTrainer(event?.trainerId);
    setDay(dates[0]);
    setChoosing(true);
    setError(undefined);
  }
  async function save(slot: Slot) {
    if (!trainer || busy) return;
    setBusy(true);
    setError(undefined);
    try {
      await book(academy, trainer, slot, editing ?? undefined);
      setChoosing(false);
      await resource.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não foi possível agendar.');
    } finally {
      setBusy(false);
    }
  }
  async function remove(event: Schedule) {
    setBusy(true);
    setError(undefined);
    try {
      await cancel(academy, event.id);
      await resource.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não foi possível cancelar.');
    } finally {
      setBusy(false);
    }
  }
  function confirmCancel(event: Schedule) {
    if (Platform.OS === 'web') {
      if (globalThis.confirm('Cancelar avaliação?')) void remove(event);
      return;
    }
    Alert.alert('Cancelar avaliação?', undefined, [
      { text: 'Voltar', style: 'cancel' },
      {
        text: 'Cancelar avaliação',
        style: 'destructive',
        onPress: () => void remove(event),
      },
    ]);
  }
  const trainerName = (id: number) =>
    resource.data?.trainers.find((t) => t.id === id)?.name ?? 'Treinador';
  const dateLabel = (date: string) =>
    new Intl.DateTimeFormat('pt-BR', {
      timeZone: timezone,
      dateStyle: 'medium',
    }).format(new Date(date));
  return (
    <View style={styles.stack}>
      {error && <AppText color={colors.danger}>{error}</AppText>}
      {choosing ? (
        <Card style={styles.stack}>
          <AppText size={20} weight="bold">
            {editing ? 'Remarcar avaliação' : 'Agendar avaliação'}
          </AppText>
          <AppText color={colors.sub}>
            Escolha o treinador, a data e um horário livre.
          </AppText>
          {resource.data?.trainers.map((t) => (
            <Button
              key={t.id}
              title={t.name + ' · ' + t.specialty}
              variant={trainer === t.id ? 'primary' : 'secondary'}
              disabled={!!editing && editing.trainerId !== t.id}
              onPress={() => setTrainer(t.id)}
            />
          ))}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.row}
          >
            {dates.map((d) => (
              <Button
                key={d}
                title={d.slice(8) + '/' + d.slice(5, 7)}
                variant={day === d ? 'primary' : 'secondary'}
                onPress={() => setDay(d)}
              />
            ))}
          </ScrollView>
          {trainer && day ? (
            <>
              {slots.loading && <State title="Consultando horários" loading />}
              {slots.error && (
                <State
                  title="Falha ao consultar horários"
                  message={slots.error}
                  onRetry={() => void slots.refresh()}
                />
              )}
              {!slots.loading && slots.data?.length === 0 && (
                <State title="Sem horários livres nesta data" />
              )}
              <View style={styles.row}>
                {slots.data?.map((slot) => (
                  <Button
                    key={slot.inicio}
                    title={hour(slot.inicio, timezone)}
                    variant="secondary"
                    disabled={busy || slots.loading || !canTrain}
                    onPress={() => void save(slot)}
                  />
                ))}
              </View>
            </>
          ) : null}
          <Button
            title="Voltar às avaliações"
            variant="ghost"
            disabled={busy}
            onPress={() => setChoosing(false)}
          />
        </Card>
      ) : (
        <>
          <Button
            title="Agendar avaliação"
            disabled={!canTrain || busy || !resource.data}
            onPress={() => begin()}
          />
          {resource.loading && !resource.data && (
            <State title="Carregando avaliações" loading />
          )}
          {resource.error && (
            <State
              title="Falha ao carregar avaliações"
              message={resource.error}
              onRetry={() => void resource.refresh()}
            />
          )}
          {resource.data?.events.length === 0 && (
            <State title="Nenhuma avaliação agendada" />
          )}
          {resource.data?.events.map((event) => (
            <Card key={event.id} style={styles.stack}>
              <AppText weight="bold" size={18}>
                {trainerName(event.trainerId)}
              </AppText>
              <AppText color={colors.sub}>
                {dateLabel(event.date)} · {hour(event.date, timezone)} ·{' '}
                {event.location}
              </AppText>
              <AppText color={colors.sub}>
                {event.status === 'booked'
                  ? 'Agendada'
                  : event.status === 'cancelled'
                    ? 'Cancelada'
                    : 'Realizada'}
              </AppText>
              {event.status === 'booked' && (
                <>
                  <Button
                    title="Remarcar"
                    variant="secondary"
                    disabled={busy || !canTrain}
                    onPress={() => begin(event)}
                  />
                  <Button
                    title="Cancelar avaliação"
                    variant="danger"
                    disabled={busy}
                    onPress={() => confirmCancel(event)}
                  />
                </>
              )}
            </Card>
          ))}
        </>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  stack: { gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
