import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

import { asUser } from '../src/api/types.ts';
import {
  allowRecurring,
  localDate,
  membershipAccess,
} from '../src/services/plan.ts';
import {
  priorityWorkout,
  weekDays,
  upcoming,
} from '../src/features/home/summary.ts';

const day = '2026-12-30';

test('os ícones das telas existem no catálogo local, inclusive sem rede', () => {
  const catalog = JSON.parse(readFileSync('assets/icons.json', 'utf8'));
  for (const dir of ['app', 'src', 'components']) {
    for (const file of readdirSync(dir, { recursive: true })) {
      if (!/\.tsx?$/.test(file)) continue;
      const contents = readFileSync(dir + '/' + file, 'utf8');
      for (const [name] of contents.matchAll(
        /(?:solar|eva|mingcute):[a-z0-9-]+/g,
      )) {
        assert.ok(catalog[name]?.body, file + ' usa ' + name);
      }
    }
  }
});
const contract = {
  id: 1,
  inicio: '2026-12-01',
  fim: '2027-01-01',
  ativa: true,
};

test('somente uma matrícula ativa sem pausa permite autorizar recorrência', () => {
  assert.equal(allowRecurring(contract), true);
  for (const change of [
    { ativa: false },
    { pausa: 'congelar' },
    { pausa: 'trancar' },
    { canceladaEm: day },
  ]) {
    assert.equal(allowRecurring({ ...contract, ...change }), false);
  }
});

test('só alunos aparecem e um vínculo misto não carrega identidade de treinador', () => {
  const owner = {
    academiaId: 7,
    nome: 'Clube',
    papeis: ['admin', 'treinador'],
    treinadorId: 8,
  };
  const student = {
    academiaId: 9,
    nome: 'Personal',
    tipo: 'personal',
    papeis: ['aluno'],
    alunoId: 55,
  };
  const { vinculos } = asUser({
    id: 2,
    vinculos: [
      owner,
      { ...owner, papeis: ['aluno'] },
      { ...owner, alunoId: 6 },
      student,
      {
        ...owner,
        academiaId: 13,
        alunoId: 9,
        papeis: ['aluno', 'treinador', 'admin'],
      },
    ],
  });
  assert.deepEqual(
    vinculos.map((v) => v.academiaId),
    [9, 13],
  );
  assert.equal(vinculos[0].alunoId, 55);
  assert.deepEqual(vinculos[1].papeis, ['aluno']);
  assert.ok(!('treinadorId' in vinculos[1]));
});

test('só a permissão explícita da unidade libera treinos e reservas', () => {
  assert.equal(membershipAccess([], day, 'liberado').canTrain, true);
  assert.equal(membershipAccess([], day, 'sem_matricula').canTrain, false);
  assert.equal(membershipAccess([contract], day, undefined).canTrain, false);
  for (const [code, label] of [
    ['sem_mensalidade', 'Mensalidade ainda não emitida'],
    ['em_atraso', 'Mensalidade em atraso'],
    ['inativo', 'Cadastro inativo'],
  ]) {
    const access = membershipAccess([contract], day, code);
    assert.equal(access.canTrain, false);
    assert.equal(access.status, label);
  }
  const expired = { ...contract, ativa: false, fim: '2026-12-29' };
  assert.equal(
    membershipAccess([expired], day, 'sem_matricula').canTrain,
    false,
  );
  assert.equal(
    membershipAccess([expired, contract], day, 'liberado').canTrain,
    true,
  );
});
test('trancamento, congelamento, reativação, transferência e troca têm saídas próprias', () => {
  const paused = { ...contract, ativa: false, pausa: 'trancar' };
  assert.equal(
    membershipAccess([paused], day, 'suspenso').status,
    'Matrícula trancada',
  );
  const ice = { ...paused, pausa: 'congelar', retorno: '2027-01-07' };
  assert.equal(membershipAccess([ice], day, 'suspenso').canTrain, false);
  assert.match(membershipAccess([ice], day, 'suspenso').status, /07\/01\/2027/);
  assert.equal(
    membershipAccess([ice, contract], day, 'liberado').canTrain,
    true,
  );
  for (const [encerramento, nome] of [
    ['transferir', 'transferida'],
    ['trocar', 'substituído'],
  ]) {
    const prior = { ...contract, encerramento, ativa: false };
    assert.ok(
      membershipAccess([prior], day, 'sem_matricula').status.includes(nome),
    );
    assert.equal(
      membershipAccess([prior, { ...contract, id: 2 }], day, 'liberado')
        .canTrain,
      true,
    );
  }
  assert.match(
    membershipAccess(
      [{ ...contract, ativa: false, inicio: '2027-01-02' }],
      day,
      'sem_matricula',
    ).status,
    /02\/01\/2027/,
  );
});
test('a semana atravessa o ano, soma treinos distintos e segue o fuso do espaço', () => {
  const today = localDate(
    new Date('2026-12-31T02:15:00Z'),
    'America/Sao_Paulo',
  );
  assert.equal(today, day);
  const week = weekDays(today, [day, day, '2026-12-27', '2027-01-01']);
  assert.equal(week[0].date, '2026-12-28');
  assert.equal(week[6].date, '2027-01-03');
  assert.equal(week.find((d) => d.isToday).count, 2);
  assert.equal(
    week.reduce((n, d) => n + d.count, 0),
    3,
  );
});
test('prioriza retomar o treino em execução sem confundir com treino encerrado', () => {
  const items = ['concluido', 'pendente', 'em_andamento'].map((status, id) => ({
    status,
    id,
  }));
  assert.equal(priorityWorkout(items).id, 2);
  assert.equal(priorityWorkout(items.slice(0, 2)).id, 1);
  assert.equal(priorityWorkout(items.slice(0, 1)), undefined);
});
test('agenda ignora cancelamentos e compara reservas e avaliações', () => {
  const now = Date.parse('2026-12-30T08:00:00Z');
  const rows = [
    { inicio: '2026-12-30T07:50:00Z' },
    { inicio: '2026-12-30T08:05:00Z', cancelada: true },
    { inicio: '2026-12-30T09:00:00Z', nome: 'Yoga' },
  ];
  const events = [{ inicio: '2026-12-30T08:45:00Z' }];
  assert.equal(upcoming(rows, events, now).type, 'evaluation');
  assert.equal(
    upcoming(rows, [{ ...events[0], canceladaEm: day }], now).name,
    'Yoga',
  );
  assert.equal(upcoming([], [], now), null);
});
