import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classAction,
  mayAct,
  visibleSection,
} from '../src/features/agenda/rules.ts';
import { dayKey, hour, upcomingDates } from '../src/features/agenda/dates.ts';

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
