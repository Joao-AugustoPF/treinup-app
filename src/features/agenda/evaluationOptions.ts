import type { Slot, Trainer } from '@/src/services/schedule';

const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function normalized(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function matchingTrainers(trainers: Trainer[], input: string) {
  const terms = normalized(input).split(/\s+/).filter(Boolean);
  return trainers.filter((t) => {
    if (t.weekdays?.length === 0) return false;
    if (!terms.length) return true;
    const text = normalized(
      [t.name, ...t.specialties, ...t.credentials].join(' '),
    );
    return terms.every((word) => text.includes(word));
  });
}

function weekday(date: string) {
  return new Date(date + 'T12:00:00Z').getUTCDay();
}

export function datesForTrainer(dates: string[], weekdays?: number[]) {
  // Versões anteriores da API não informam os dias de atendimento.
  return weekdays
    ? dates.filter((day) => weekdays.includes(weekday(day)))
    : dates;
}

export function attendanceDays(weekdays?: number[]) {
  if (!weekdays?.length) return '';
  const ordered = [1, 2, 3, 4, 5, 6, 0].filter((day) => weekdays.includes(day));
  if (ordered.length === 7) return 'Todos os dias';
  if (
    ordered.length > 2 &&
    ordered.every((day, i) => day === (ordered[0] + i) % 7)
  ) {
    return (
      days[ordered[0]] + ' a ' + days[ordered[ordered.length - 1]].toLowerCase()
    );
  }
  return ordered.map((day) => days[day]).join(' · ');
}

export function groupSlots(slots: Slot[]) {
  const groups = new Map<
    string,
    { location: string; minutes: number; slots: Slot[] }
  >();
  for (const slot of slots) {
    const minutes = (Date.parse(slot.fim) - Date.parse(slot.inicio)) / 60000;
    const key = minutes + ':' + slot.local;
    const group = groups.get(key) ?? {
      location: slot.local,
      minutes,
      slots: [],
    };
    group.slots.push(slot);
    groups.set(key, group);
  }
  return [...groups.values()];
}
