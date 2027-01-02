import { academyPath, pages, request } from '../api/client';
import type { Api } from '../api/types';

export type Schedule = {
  id: number;
  date: string;
  end: string;
  trainerId: number;
  location: string;
  status: 'booked' | 'completed' | 'cancelled';
};
export type Trainer = {
  id: number;
  name: string;
  photo?: number;
  specialties: string[];
  bio?: string;
  credentials: string[];
  weekdays?: number[];
};
export type Slot = { inicio: string; fim: string; local: string };

export async function evaluationSchedule(
  academy: string,
  student: number,
  signal: AbortSignal,
) {
  const path = academyPath(academy);
  const events = await pages<Api['Avaliacao']>(
    path + '/alunos/' + student + '/avaliacoes',
    signal,
  );
  return {
    events: events.map((e): Schedule => ({
      id: e.id,
      date: e.inicio,
      end: e.fim,
      location: e.local,
      trainerId: e.treinadorId,
      status: e.canceladaEm
        ? 'cancelled'
        : Date.parse(e.inicio) < Date.now()
          ? 'completed'
          : 'booked',
    })),
  };
}

export async function evaluationTrainers(
  academy: string,
  signal: AbortSignal,
): Promise<Trainer[]> {
  const rows = await pages<Api['Treinador']>(
    academyPath(academy, '/treinadores?status=ativo'),
    signal,
  );
  return rows.map((t) => ({
    id: t.id,
    name: t.nome,
    photo: t.fotoAgendaId,
    specialties: t.especialidades ?? [],
    bio: t.biografia?.trim(),
    credentials: t.certificacoes ?? [],
    weekdays: t.diasAvaliacao,
  }));
}

export function availableSlots(
  academy: string,
  trainer: number,
  day: string,
  signal: AbortSignal,
) {
  return pages<Slot>(
    academyPath(
      academy,
      '/treinadores/' + trainer + '/horarios-disponiveis?data=' + day,
    ),
    signal,
  );
}

export function book(
  academy: string,
  trainer: number,
  slot: Slot,
  event?: Schedule,
) {
  const route = academyPath(academy, '/avaliacoes');
  const { inicio, fim } = slot;
  return event
    ? request(route + '/' + event.id, { method: 'PUT', body: { inicio, fim } })
    : request(route, {
        method: 'POST',
        body: { inicio, fim, treinadorId: trainer },
      });
}

export function cancel(academy: string, id: number) {
  return request<void>(academyPath(academy, '/avaliacoes/' + id), {
    method: 'DELETE',
  });
}
