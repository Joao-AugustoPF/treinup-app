import { useCallback, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStudent } from '@/src/context/StudentContext';
import { ApiError } from '@/src/api/client';
import {
  availableSlots,
  book,
  type Schedule,
  type Slot,
  type Trainer,
} from '@/src/services/schedule';
import {
  AppText,
  Button,
  Header,
  Icon,
  IconButton,
  State,
  useColors,
} from '@/src/ui';
import { hour, upcomingDates } from './dates';
import { datesForTrainer, groupSlots } from './evaluationOptions';
import { TrainerProfile } from './TrainerDirectory';
import { useResource } from './useResource';

const weekday = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'UTC',
  weekday: 'short',
});
const month = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'UTC',
  month: 'short',
});
const fullDate = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'UTC',
  dateStyle: 'full',
});

function DayStrip({
  dates,
  title,
  selected,
  choose,
  disabled,
}: {
  dates: string[];
  title: string;
  selected: string;
  choose: (value: string) => void;
  disabled: boolean;
}) {
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const perPage = Math.max(
    2,
    Math.min(
      7,
      Math.floor((Math.min(720, width) - 32) / (64 * Math.max(1, fontScale))),
    ),
  );
  const start = Math.floor(dates.indexOf(selected) / perPage) * perPage;
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <AppText
          style={{ flex: 1 }}
          weight="bold"
          size={18}
          accessibilityRole="header"
        >
          {title}
        </AppText>
        {dates.length > perPage && (
          <>
            <IconButton
              name="solar:alt-arrow-left-linear"
              label="Datas anteriores"
              disabled={disabled || start === 0}
              onPress={() => choose(dates[start - perPage])}
            />
            <IconButton
              name="solar:alt-arrow-right-linear"
              label="Próximas datas"
              disabled={disabled || start + perPage >= dates.length}
              onPress={() => choose(dates[start + perPage])}
            />
          </>
        )}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {dates.slice(start, start + perPage).map((date) => {
          const active = date === selected;
          const instant = new Date(date + 'T12:00:00Z');
          const color = active ? '#FFF' : c.sub;
          return (
            <Pressable
              key={date}
              accessibilityRole="button"
              accessibilityLabel={fullDate.format(instant)}
              accessibilityState={{ selected: active, disabled }}
              disabled={disabled}
              onPress={() => choose(date)}
              style={({ pressed }) => [
                styles.day,
                {
                  backgroundColor: active
                    ? '#195EC3'
                    : pressed
                      ? c.soft
                      : c.muted,
                },
              ]}
            >
              <AppText
                size={12}
                color={color}
                weight="medium"
                style={{ textTransform: 'capitalize' }}
              >
                {weekday.format(instant).replace('.', '')}
              </AppText>
              <AppText size={20} color={active ? '#FFF' : c.text} weight="bold">
                {date.slice(-2)}
              </AppText>
              <AppText size={12} color={color}>
                {month.format(instant).replace('.', '')}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function SlotGroups({
  slots,
  chosen,
  choose,
  busy,
}: {
  slots: Slot[];
  chosen?: Slot;
  choose: (value: Slot) => void;
  busy: boolean;
}) {
  const { timezone } = useStudent();
  const c = useColors();
  return groupSlots(slots).map(({ location, minutes, slots: times }) => (
    <View key={minutes + ':' + location} style={{ gap: 10 }}>
      <View style={styles.row}>
        <Icon name="solar:map-point-bold-duotone" color={c.sub} size={18} />
        <AppText color={c.sub} style={{ flex: 1 }}>
          {location} · {minutes} min
        </AppText>
      </View>
      <View style={styles.times}>
        {times.map((slot) => {
          const active = slot === chosen;
          const start = hour(slot.inicio, timezone);
          return (
            <Pressable
              key={slot.inicio}
              accessibilityRole="button"
              accessibilityLabel={
                start + ' às ' + hour(slot.fim, timezone) + ', ' + location
              }
              accessibilityState={{ selected: active, disabled: busy }}
              disabled={busy}
              onPress={() => choose(slot)}
              style={({ pressed }) => [
                styles.time,
                {
                  backgroundColor: active || pressed ? c.soft : c.surface,
                  borderColor: active ? c.primary : c.line,
                },
              ]}
            >
              {active && (
                <Icon name="eva:checkmark-fill" color={c.primary} size={17} />
              )}
              <AppText
                size={15}
                weight="semibold"
                color={active ? c.primary : c.text}
              >
                {start}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  ));
}

export function EvaluationBooking({
  trainer,
  editing,
  close,
  onSaved,
}: {
  trainer: Trainer;
  editing?: Schedule;
  close: () => void;
  onSaved: () => void;
}) {
  const { academy, timezone, canTrain } = useStudent();
  const c = useColors();
  const dates = datesForTrainer(upcomingDates(timezone), trainer.weekdays);
  const [requested, setRequested] = useState<string>();
  const day = requested && dates.includes(requested) ? requested : dates[0];
  const [choice, setChoice] = useState<Slot>();
  const [message, setMessage] = useState<string>();
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const load = useCallback(
    async (signal: AbortSignal) => ({
      day,
      items: day ? await availableSlots(academy, trainer.id, day, signal) : [],
    }),
    [academy, trainer.id, day],
  );
  const slots = useResource(load);
  const items =
    slots.data?.day === day && !slots.loading && !slots.error
      ? slots.data.items
      : undefined;
  const selected = choice && items?.includes(choice) ? choice : undefined;
  const back = () => {
    if (!saving.current) close();
  };
  async function confirm() {
    if (!canTrain || !selected || saving.current) return;
    saving.current = true;
    setBusy(true);
    setMessage(undefined);
    try {
      await book(academy, trainer.id, selected, editing);
      onSaved();
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        setChoice(undefined);
        setMessage('Esse horário não está mais disponível. Escolha outro.');
        await slots.refresh();
      } else {
        setMessage(
          e instanceof Error ? e.message : 'Não foi possível agendar.',
        );
      }
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }
  return (
    <Modal
      visible
      animationType="slide"
      onRequestClose={back}
      presentationStyle="fullScreen"
    >
      <SafeAreaView
        style={{ flex: 1, backgroundColor: c.bg }}
        accessibilityViewIsModal
      >
        <View style={styles.container}>
          <Header
            title={editing ? 'Remarcar avaliação' : 'Agendar avaliação'}
            onBack={back}
          />
        </View>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[styles.container, styles.body]}
        >
          <TrainerProfile trainer={trainer} />
          {editing && (
            <AppText color={c.sub}>
              Horário atual ·{' '}
              {new Date(editing.date).toLocaleDateString('pt-BR', {
                timeZone: timezone,
              })}{' '}
              às {hour(editing.date, timezone)}
            </AppText>
          )}
          <DayStrip
            title={editing ? 'Nova data' : 'Escolha a data'}
            dates={dates}
            selected={day}
            disabled={busy}
            choose={(date) => {
              if (date === day) return;
              setRequested(date);
              setChoice(undefined);
              setMessage(undefined);
            }}
          />
          <View style={styles.section}>
            <AppText weight="bold" size={18} accessibilityRole="header">
              Horários disponíveis
            </AppText>
            {!!message && (
              <AppText accessibilityRole="alert" color={c.danger}>
                {message}
              </AppText>
            )}
            {slots.loading ? (
              <State title="Consultando horários" loading />
            ) : slots.error ? (
              <State
                title="Falha ao consultar horários"
                message={slots.error}
                onRetry={() => void slots.refresh()}
              />
            ) : (
              items &&
              (items.length ? (
                <SlotGroups
                  slots={items}
                  chosen={selected}
                  busy={busy}
                  choose={(slot) => {
                    setMessage(undefined);
                    setChoice(slot);
                  }}
                />
              ) : (
                <AppText color={c.sub} accessibilityLiveRegion="polite">
                  Sem vagas nesta data. Escolha outro dia.
                </AppText>
              ))
            )}
          </View>
        </ScrollView>
        {selected && (
          <View style={[styles.footer, { borderColor: c.line }]}>
            <View style={[styles.container, { gap: 10 }]}>
              <View style={styles.row} accessibilityLiveRegion="polite">
                <Icon
                  name="solar:calendar-bold-duotone"
                  size={21}
                  color={c.primary}
                />
                <AppText weight="semibold" style={{ flex: 1 }}>
                  {new Date(selected.inicio).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'short',
                    timeZone: timezone,
                  })}{' '}
                  · {hour(selected.inicio, timezone)} às{' '}
                  {hour(selected.fim, timezone)}
                </AppText>
              </View>
              <Button
                title={editing ? 'Confirmar remarcação' : 'Confirmar avaliação'}
                accessibilityHint={trainer.name + ', ' + selected.local}
                loading={busy}
                disabled={!canTrain}
                onPress={() => void confirm()}
              />
            </View>
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  body: { paddingTop: 8, paddingBottom: 28, gap: 22 },
  section: { gap: 12 },
  day: {
    flex: 1,
    maxWidth: 96,
    paddingVertical: 9,
    paddingHorizontal: 3,
    alignItems: 'center',
    borderRadius: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  time: {
    minHeight: 46,
    minWidth: 92,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    flexDirection: 'row',
    gap: 4,
  },
  footer: { borderTopWidth: 1, paddingVertical: 14 },
});
