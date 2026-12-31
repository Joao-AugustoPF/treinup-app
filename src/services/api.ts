import { randomUUID } from 'expo-crypto';
import { academyPath, ApiError, pages, request } from '../api/client';
import type { Api } from '../api/types';
import { secureStore } from '../utils/secureStore';

export type SessionClass = {
  id: number;
  name: string;
  type: Api['Aula']['tipo'];
  status: Api['Aula']['status'];
  trainer: string;
  location: string;
  start: string;
  end: string;
  timezone: string;
  capacity: number;
  bookingsCount: number;
  reservation?: Api['MinhaReserva'];
};

export type ClassAccount = { id: string; studentId?: number };

export async function loadClasses(
  gym: ClassAccount,
  signal?: AbortSignal,
): Promise<SessionClass[]> {
  const path = academyPath(gym.id);
  const range = new URLSearchParams({
    inicio: new Date(Date.now() - 86400000).toISOString(),
    fim: new Date(Date.now() + 30 * 86400000).toISOString(),
  });
  const [academy, classes, trainers, bookings] = await Promise.all([
    request<Api['Academia']>(path, { signal }),
    pages<Api['Aula']>(path + '/aulas?' + range.toString(), signal),
    pages<Api['Treinador']>(path + '/treinadores', signal),
    gym.studentId
      ? pages<Api['MinhaReserva']>(path + '/minhas-reservas', signal)
      : [],
  ]);
  const teachers = new Map(trainers.map((t) => [t.id, t.nome]));
  const active = new Map(
    bookings.filter((b) => !b.cancelada).map((b) => [b.aulaId, b]),
  );
  return classes.map((item) => ({
    id: item.id,
    name: item.nome,
    type: item.tipo,
    status: item.status,
    start: item.inicio,
    end: item.fim,
    timezone: academy.fuso,
    location: item.local,
    capacity: item.capacidade,
    bookingsCount: item.capacidade - item.vagas,
    trainer: teachers.get(item.treinadorId) ?? 'Treinador da academia',
    reservation: active.get(item.id),
  }));
}

export async function classWait(
  academy: string,
  classId: number,
  signal?: AbortSignal,
) {
  // O servidor retorna apenas a entrada do aluno autenticado.
  const result = await request<{ items: Api['EsperaAula'][] }>(
    academyPath(academy, '/aulas/' + classId + '/espera'),
    { signal },
  );
  return result.items.find((item) => item.status === 'aguardando');
}

export function enterWait(academy: string, classId: number) {
  return request<Api['Identificador']>(
    academyPath(academy, '/aulas/' + classId + '/espera'),
    { method: 'POST', body: {} },
  );
}

export function leaveWait(academy: string, classId: number, waitId: number) {
  return request<void>(
    academyPath(academy, '/aulas/' + classId + '/espera/' + waitId),
    { method: 'DELETE' },
  );
}

const pending = new Map<string, Promise<void>>();
export function changeBooking(gym: ClassAccount, item: SessionClass) {
  if (!gym.studentId) throw new Error('Selecione um vínculo de aluno.');
  const key = ['treinopp', 'reserva', gym.id, gym.studentId, item.id].join('.');
  const current = pending.get(key);
  if (current) return current;
  const next = submitBooking(gym.id, item, key).finally(() =>
    pending.delete(key),
  );
  pending.set(key, next);
  return next;
}

async function submitBooking(academy: string, item: SessionClass, key: string) {
  if (item.reservation) {
    await request(academyPath(academy, '/reservas/' + item.reservation.id), {
      method: 'DELETE',
    });
    await secureStore.remove(key);
    return;
  }
  const idempotencyKey = (await secureStore.get(key)) ?? randomUUID();
  await secureStore.set(key, idempotencyKey);
  try {
    await request<Api['Identificador']>(
      academyPath(academy, '/aulas/' + item.id + '/reservas'),
      {
        method: 'POST',
        body: {},
        idempotencyKey,
      },
    );
  } catch (error) {
    if (
      error instanceof ApiError &&
      [400, 403, 404, 409].includes(error.status)
    )
      await secureStore.remove(key);
    throw error;
  }
  await secureStore.remove(key);
}
