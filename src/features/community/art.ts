import type { Api } from '../../api/types';

export const formats = { Feed: 1350, Story: 1920 };
export type Format = keyof typeof formats;

export function dimensions(format: Format, scale: number) {
  return {
    width: Math.round(1080 / scale),
    height: Math.round(formats[format] / scale),
  };
}

export function workoutStats(
  workout: Api['Treino'],
  student: number,
  timezone: string,
) {
  if (
    workout.alunoId !== student ||
    !workout.concluidoEm ||
    !Number.isFinite(Date.parse(workout.concluidoEm))
  ) {
    throw new Error('Escolha um treino seu já concluído.');
  }
  const entries = workout.seriesRealizadas;
  return {
    date: new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      timeZone: timezone,
    }).format(new Date(workout.concluidoEm)),
    exercises: new Set(entries.map((entry) => entry.exercicioId)).size,
    sets: entries.length,
    reps: entries.reduce((sum, entry) => sum + entry.repeticoes, 0),
  };
}

export type WorkoutStats = ReturnType<typeof workoutStats>;
export function badgeCaption(stats: WorkoutStats) {
  return [
    stats.date,
    stats.exercises + (stats.exercises === 1 ? ' exercício' : ' exercícios'),
    stats.sets + (stats.sets === 1 ? ' série' : ' séries'),
    stats.reps + ' repetições',
  ].join(' · ');
}

// A captura do iOS fornece um caminho local e a do Android já retorna uma URI.
export function imageUri(path: string) {
  if (path.startsWith('file:///')) return path;
  if (path.startsWith('/') && !path.startsWith('//')) return 'file://' + path;
  throw new Error('Arquivo temporário de imagem inválido.');
}
