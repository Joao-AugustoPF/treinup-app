import { academyPath, request } from '../api/client';
import type { Api, Page } from '../api/types';

export type Exercise = Api['Treino']['exercicios'][number];
type Entry = Api['Treino']['seriesRealizadas'][number];

export function seriesRemaining(count: number, done: Entry[]) {
  return Array.from({ length: count }, (_, i) => i + 1).find(
    (i) => !done.some((item) => item.serie === i),
  );
}

export async function workoutDetails(
  academy: string,
  id: number,
  signal?: AbortSignal,
) {
  const data = await request<Api['Treino']>(
    academyPath(academy, '/treinos/' + id),
    { signal },
  );
  const exercises = data.exercicios.map((item) => {
    const done = data.seriesRealizadas.filter(
      (entry) => entry.exercicioId === item.exercicioId,
    );
    const rest = item.descansoSegundos ?? 0;
    const info = item.movekit;
    return {
      id: item.exercicioId,
      workoutId: id,
      name: item.nome,
      muscle: info
        ? [...info.principais, ...info.equipamentos].join(' · ')
        : '',
      sets: item.series,
      reps: item.repeticoes,
      grams: item.pesoGramas,
      restSeconds: rest,
      rest:
        rest >= 60
          ? Math.floor(rest / 60) +
            ' min' +
            (rest % 60 ? ' ' + (rest % 60) + ' s' : '')
          : rest + ' s',
      done,
      next: seriesRemaining(item.series, done),
      instructions: [item.descricao, item.orientacoes].filter(Boolean),
      tips: info
        ? [info.dificuldade, info.movimentos.join(', ')].filter(Boolean)
        : [],
      movekit: info,
      videoId: item.videoId,
    };
  });
  return {
    id,
    alunoId: data.alunoId,
    name: data.nome,
    focus: [
      data.tipo,
      data.frequenciaSemanal ? data.frequenciaSemanal + '× por semana' : '',
    ]
      .filter(Boolean)
      .join(' · '),
    instructions: data.orientacoes,
    completed: !!data.concluidoEm,
    exercises,
  };
}

export type Workout = Awaited<ReturnType<typeof workoutDetails>>;
export type WorkoutExercise = Workout['exercises'][number];

export async function workoutPage(
  academy: string,
  student: number,
  page: number,
  signal: AbortSignal,
) {
  const list = await request<Page<Api['ResumoTreino']>>(
    academyPath(academy, `/alunos/${student}/treinos?pageSize=5&page=${page}`),
    { signal },
  );
  const items = await Promise.all(
    list.items.map((w) => workoutDetails(academy, w.id, signal)),
  );
  if (items.some((item) => item.alunoId !== student))
    throw new Error('Treino indisponível.');
  return { items, total: list.total };
}

export async function logSet(
  academy: string,
  exercise: WorkoutExercise,
  reps: number,
  kilos: number,
) {
  if (
    !exercise.next ||
    !Number.isInteger(reps) ||
    reps < 1 ||
    reps > 1000 ||
    !Number.isFinite(kilos) ||
    kilos < 0 ||
    kilos > 2000
  )
    throw new Error('Confira os valores informados.');
  const body: Api['Serie'] = {
    exercicioId: exercise.id,
    serie: exercise.next,
    repeticoes: reps,
    pesoGramas: Math.round(kilos * 1000),
  };
  await request(academyPath(academy, `/treinos/${exercise.workoutId}/series`), {
    method: 'POST',
    body,
  });
}

export function finish(academy: string, id: number) {
  return request<void>(academyPath(academy, `/treinos/${id}/conclusao`), {
    method: 'POST',
  });
}
