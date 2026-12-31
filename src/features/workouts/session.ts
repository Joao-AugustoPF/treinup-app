export function nextExercise<T extends { next?: number }>(
  exercises: T[],
): number {
  return exercises.findIndex((exercise) => exercise.next !== undefined);
}

export function secondsLeft(deadline: number, now: number) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function clockLabel(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

export function boundedStep(value: number, delta: number, max: number) {
  return Math.min(max, Math.max(0, Math.round((value + delta) * 1000) / 1000));
}
export function currentTime() {
  return Date.now();
}

export function workoutId(value: string | undefined) {
  if (!value || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

export function keepRest(currentId: number | undefined, nextId: number) {
  return currentId === nextId;
}
