import type { Api } from '@/src/api/types';

type Summary = Api['ResumoTreino'];
export function priorityWorkout(items: Summary[]) {
  return (
    items.find((t) => t.status === 'em_andamento') ??
    items.find((t) => t.status === 'pendente')
  );
}

export function weekDays(today: string, completed: string[]) {
  const current = new Date(today + 'T12:00:00Z');
  const monday = current.getUTCDate() - ((current.getUTCDay() + 6) % 7);
  return ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(
    (label, index) => {
      const value = new Date(current);
      value.setUTCDate(monday + index);
      const date = value.toISOString().slice(0, 10);
      return {
        label,
        date,
        isToday: date === today,
        count: completed.filter((v) => v === date).length,
      };
    },
  );
}

export type Appointment = {
  type: 'class' | 'evaluation';
  name: string;
  start: string;
  location: string;
};
export function upcoming(
  reservations: Api['MinhaReserva'][],
  evaluations: Api['Avaliacao'][],
  now: number,
) {
  const agenda: Appointment[] = [];
  for (const item of reservations) {
    if (!item.cancelada && Date.parse(item.inicio) >= now)
      agenda.push({
        type: 'class',
        name: item.nome,
        start: item.inicio,
        location: item.local,
      });
  }
  for (const item of evaluations) {
    if (!item.canceladaEm && Date.parse(item.inicio) >= now)
      agenda.push({
        type: 'evaluation',
        name: 'Avaliação física',
        start: item.inicio,
        location: item.local,
      });
  }
  return (
    agenda.sort((a, b) => Date.parse(a.start) - Date.parse(b.start))[0] ?? null
  );
}
