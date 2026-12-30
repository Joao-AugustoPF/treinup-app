import { randomUUID } from 'expo-crypto';
import { academyPath, ApiError, pages, request } from '../api/client';
import type { Api } from '../api/types';
import { secureStore } from '../utils/secureStore';
import type { ClassType, ClassStatus } from '@/types';

export type SessionClass = {
  id: number;
  name: string;
  type: ClassType;
  status: ClassStatus;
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

const pending = new Map<string, Promise<void>>();

export function changeBooking(gym: ClassAccount, item: SessionClass) {
  if (!gym.studentId) throw new Error('Use um convite de aluno para reservar.');
  const key = ['treinopp', 'reserva', gym.id, gym.studentId, item.id].join('.');
  const current = pending.get(key);
  if (current) return current;
  const next = submitBooking(gym.id, item, key).finally(() =>
    pending.delete(key),
  );
  pending.set(key, next);
  return next;
}

async function submitBooking(
  academyId: string,
  item: SessionClass,
  key: string,
) {
  if (item.reservation) {
    await request(academyPath(academyId, '/reservas/' + item.reservation.id), {
      method: 'DELETE',
    });
    await secureStore.remove(key);
    return;
  }
  const idempotencyKey = (await secureStore.get(key)) ?? randomUUID();
  await secureStore.set(key, idempotencyKey);
  try {
    await request<Api['Identificador']>(
      academyPath(academyId, '/aulas/' + item.id + '/reservas'),
      {
        method: 'POST',
        body: {},
        idempotencyKey,
      },
    );
  } catch (error) {
    // Uma resposta perdida deixa a mesma chave disponível para o próximo envio.
    if (
      error instanceof ApiError &&
      [400, 403, 404, 409].includes(error.status)
    )
      await secureStore.remove(key);
    throw error;
  }
  await secureStore.remove(key);
}
