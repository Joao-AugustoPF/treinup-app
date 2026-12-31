import test from 'node:test';
import assert from 'node:assert/strict';
import {
  boundedStep,
  clockLabel,
  keepRest,
  nextExercise,
  secondsLeft,
  workoutId,
} from '../src/features/workouts/session.ts';
import {
  metricPoints,
  parseMeasurement,
  plotPoints,
} from '../src/features/progress/metrics.ts';

test('retoma o primeiro exercício com série pendente', () => {
  assert.equal(
    nextExercise([{ next: undefined }, { next: 2 }, { next: 1 }]),
    1,
  );
  assert.equal(nextExercise([{ next: undefined }]), -1);
});

test('descanso usa o prazo real e termina em zero', () => {
  assert.equal(secondsLeft(10000, 1001), 9);
  assert.equal(secondsLeft(10000, 11000), 0);
  assert.equal(clockLabel(90), '1:30');
  assert.equal(boundedStep(0, -1, 100), 0);
  assert.equal(boundedStep(99.9, 1, 100), 100);
  assert.equal(keepRest(23, 23), true);
  assert.equal(keepRest(23, 24), false);
});

test('identificador de retomada aceita qualquer página sem converter valores inválidos', () => {
  assert.equal(workoutId('27'), 27);
  for (const value of [undefined, '', '0', '-1', '2e3', '9007199254740992'])
    assert.equal(workoutId(value), null);
});

test('medidas aceitam vírgula e rejeitam valores inválidos', () => {
  assert.equal(parseMeasurement('72,5', 'kg'), 72.5);
  assert.equal(parseMeasurement('101', '%'), null);
  for (const input of ['', '0', '0,0', '-1', '1e3', 'abc', '1,2,3'])
    assert.equal(parseMeasurement(input, 'kg'), null);
});

test('gráfico respeita período, ausência de medidas e valores constantes', () => {
  const groups = [
    { date: new Date(2026, 0, 1, 12), metrics: { weight: 70 } },
    { date: new Date(2026, 0, 25, 12), metrics: { weight: 71 } },
    { date: new Date(2026, 0, 30, 12), metrics: { bmi: 22 } },
  ];
  assert.deepEqual(metricPoints(groups, 'weight', 7, new Date(2026, 0, 30)), [
    { date: groups[1].date, value: 71 },
  ]);
  assert.deepEqual(plotPoints([3, 3], 100, 50), [
    { x: 0, y: 25 },
    { x: 100, y: 25 },
  ]);
  assert.deepEqual(plotPoints([2, 4], 100, 50), [
    { x: 0, y: 50 },
    { x: 100, y: 0 },
  ]);
});
