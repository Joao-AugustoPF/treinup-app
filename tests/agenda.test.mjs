import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classAction,
  mayAct,
  visibleSection,
} from '../src/features/agenda/rules.ts';
import { dayKey, hour, upcomingDates } from '../src/features/agenda/dates.ts';
import {
  attendanceDays,
  datesForTrainer,
  groupSlots,
  matchingTrainers,
} from '../src/features/agenda/evaluationOptions.ts';

test('a reserva e a fila existentes têm precedência sobre vagas disponíveis', () => {
  assert.equal(classAction(true, true, false), 'cancel');
  assert.equal(classAction(false, true, false), 'leave');
  assert.equal(classAction(false, false, true), 'enter');
  assert.equal(classAction(false, false, false), 'book');
});

test('plano inativo permite sair e cancelar, mas impede novas inscrições', () => {
  for (const action of ['cancel', 'leave'])
    assert.equal(mayAct(action, false, 'scheduled', false), true);
  for (const action of ['enter', 'book'])
    assert.equal(mayAct(action, false, 'confirmed', false), false);
});

test('aulas encerradas ou com presença não aceitam alterações', () => {
  assert.equal(mayAct('cancel', true, 'completed', false), false);
  assert.equal(mayAct('cancel', true, 'confirmed', true), false);
  assert.equal(mayAct('book', true, 'scheduled', false), true);
});

test('datas e horários seguem o fuso da academia na virada do dia', () => {
  const instant = new Date('2026-01-01T01:30:00Z');
  assert.equal(dayKey(instant, 'America/Sao_Paulo'), '2025-12-31');
  assert.equal(hour(instant.toISOString(), 'America/Sao_Paulo'), '22:30');
  const dates = upcomingDates('America/Sao_Paulo', instant);
  assert.equal(dates.length, 30);
  assert.deepEqual(dates.slice(0, 3), [
    '2025-12-31',
    '2026-01-01',
    '2026-01-02',
  ]);
});

test('a guia solicitada respeita as preferências e há estado vazio quando ambas estão ocultas', () => {
  assert.equal(visibleSection('avaliacoes', true, true), 'avaliacoes');
  assert.equal(visibleSection('avaliacoes', true, false), 'aulas');
  assert.equal(visibleSection('aulas', false, true), 'avaliacoes');
  assert.equal(visibleSection('aulas', false, false), undefined);
});

test('busca combina nome, especialidade e certificação sem acentos e omite quem não atende', () => {
  const ana = {
    name: 'Ana Cláudia',
    specialties: ['Musculação', 'Força'],
    credentials: ['Pilates'],
    weekdays: [1, 3],
  };
  const old = { name: 'João', specialties: [], credentials: [] };
  const trainers = [ana, { ...ana, weekdays: [] }, old];
  assert.deepEqual(matchingTrainers(trainers, ' clAUDia   FORCA '), [ana]);
  assert.deepEqual(matchingTrainers(trainers, 'pilates'), [ana]);
  assert.deepEqual(matchingTrainers(trainers, 'joao'), [old]);
  assert.deepEqual(matchingTrainers(trainers, 'cross'), []);
  assert.deepEqual(matchingTrainers(trainers, ''), [ana, old]);
});

test('a agenda usa os dias da academia e aceita a API anterior sem calendário semanal', () => {
  const dates = ['2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03'];
  assert.deepEqual(datesForTrainer(dates, [0, 4]), [dates[0], dates[3]]);
  assert.deepEqual(datesForTrainer(dates, []), []);
  assert.deepEqual(datesForTrainer(dates, undefined), dates);
  assert.equal(attendanceDays([1, 2, 3, 4, 5]), 'Seg a sex');
  assert.equal(attendanceDays([0, 2, 6]), 'Ter · Sáb · Dom');
  assert.equal(attendanceDays([0, 1, 2, 3, 4, 5, 6]), 'Todos os dias');
});

test('horários mantêm o local, a duração e os instantes recebidos para a confirmação', () => {
  const slots = [
    {
      local: 'Sala 1',
      inicio: '2027-01-02T12:00:00Z',
      fim: '2027-01-02T12:45:00Z',
    },
    {
      local: 'Sala 2',
      inicio: '2027-01-02T13:00:00Z',
      fim: '2027-01-02T13:45:00Z',
    },
    {
      local: 'Sala 1',
      inicio: '2027-01-02T14:00:00Z',
      fim: '2027-01-02T14:30:00Z',
    },
    {
      local: 'Sala 1',
      inicio: '2027-01-02T15:00:00Z',
      fim: '2027-01-02T15:45:00Z',
    },
  ];
  assert.deepEqual(groupSlots(slots), [
    { location: 'Sala 1', minutes: 45, slots: [slots[0], slots[3]] },
    { location: 'Sala 2', minutes: 45, slots: [slots[1]] },
    { location: 'Sala 1', minutes: 30, slots: [slots[2]] },
  ]);
});
