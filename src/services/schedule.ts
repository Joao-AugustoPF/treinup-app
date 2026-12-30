import { academyPath, pages, request } from '../api/client';
import type { Api } from '../api/types';

export type Schedule = {
  id: string;
  date: Date;
  time: string;
  trainerId: string;
  status: 'booked' | 'completed' | 'cancelled';
  timeZone: string;
  location: string;
};
export type Trainer = {
  id: string;
  name: string;
  specialty: string;
  image?: string;
};
export type Slot = { inicio: string; fim: string; local: string };

export const hour = (iso: string, timeZone: string) =>
  new Date(iso).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  });
export const dateKey = (date: Date) => date.toLocaleDateString('sv-SE');

export function upcomingDates(timeZone: string) {
  const start = new Date(
    new Date().toLocaleDateString('sv-SE', { timeZone }) + 'T12:00:00',
  );
  return Array.from(
    { length: 30 },
    (_, index) =>
      new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + index,
        12,
      ),
  );
}

export async function evaluationSchedule(
  academy: string,
  student: number,
  timeZone: string,
  signal: AbortSignal,
) {
  const path = academyPath(academy);
  const profile = path + '/alunos/' + student;
  const [trainers, events, details] = await Promise.all([
    pages<Api['Treinador']>(path + '/treinadores?status=ativo', signal),
    pages<Api['Avaliacao']>(profile + '/avaliacoes', signal),
    request<Api['Aluno']>(profile, { signal }),
  ]);
  return {
    trainers: trainers.map((t) => ({
      id: String(t.id),
      name: t.nome,
      specialty: t.especialidades?.join(', ') || 'Treinador',
    })),
    events: events.map(
      (e): Schedule => ({
        id: String(e.id),
        date: new Date(e.inicio),
        time: hour(e.inicio, timeZone),
        timeZone,
        location: e.local,
        trainerId: String(e.treinadorId),
        status: e.canceladaEm
          ? 'cancelled'
          : Date.parse(e.inicio) < Date.now()
            ? 'completed'
            : 'booked',
      }),
    ),
    limit: details.maxReservas ?? 0,
  };
}

export function availableSlots(
  academy: string,
  trainer: string,
  day: Date,
  signal: AbortSignal,
) {
  return pages<Slot>(
    academyPath(
      academy,
      `/treinadores/${trainer}/horarios-disponiveis?data=${dateKey(day)}`,
    ),
    signal,
  );
}
export function book(
  academy: string,
  trainer: string,
  slot: Slot,
  event?: Schedule | null,
) {
  const { inicio, fim } = slot;
  const route = academyPath(academy, '/avaliacoes');
  if (event)
    return request(route + '/' + event.id, {
      method: 'PUT',
      body: { inicio, fim },
    });
  return request(route, {
    method: 'POST',
    body: { inicio, fim, treinadorId: Number(trainer) },
  });
}
export function cancel(academy: string, id: string) {
  return request<void>(academyPath(academy, '/avaliacoes/' + id), {
    method: 'DELETE',
  });
}
