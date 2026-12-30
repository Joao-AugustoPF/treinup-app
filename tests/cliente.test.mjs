import { loadInboxPage } from '../src/services/inboxPage.ts';
import { deviceBindings } from '../src/services/deviceBinding.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import { mediaLink } from '../src/services/mediaLink.ts';
import { authorizationLink, paymentLink } from '../src/services/paymentLink.ts';
import { historyByDate, percentChange } from '../src/services/measurements.ts';

test('abre apenas o checkout autorizado com uma única preferência', () => {
  for (const host of ['www.mercadopago.com.br', 'sandbox.mercadopago.com']) {
    for (const path of ['checkout', 'mlb/checkout']) {
      const url = `https://${host}/${path}/v1/redirect?pref_id=12-aa_b`;
      assert.equal(paymentLink(url), url);
      for (const invalid of [
        url.replace('https:', 'http:'),
        url.replace(host, host + '.example.org'),
        url.replace(host, 'a@' + host),
        url + '&pref_id=2',
        url + '#destino',
        url.replace(path, 'perfil'),
        url.replace('12-aa_b', ''),
        url.replace('12-aa_b', 'a%20b'),
      ])
        assert.throws(() => paymentLink(invalid));
    }
  }
});

test('o último registro do dia da academia vence inclusive na virada em UTC', () => {
  const record = (valor, registradoEm, unidade = 'kg') => ({
    tipo: 'weight',
    valor,
    registradoEm,
    unidade,
  });
  const readings = [
    record(72, '2026-03-04T03:00:00Z'),
    record(71, '2026-03-03T23:30:00Z'),
    record(70, '2026-03-04T02:59:00Z'),
    record(100, '2026-03-05T14:00:00Z', 'lb'),
  ];
  const { groups, latest } = historyByDate(readings, 'America/Sao_Paulo');
  assert.deepEqual(
    groups.map(({ date, metrics }) => [date.getDate(), metrics.weight]),
    [
      [3, 70],
      [4, 72],
    ],
  );
  assert.equal(latest.weight, 72);
  assert.equal(percentChange(groups, 'weight'), '2.9');
  assert.equal(percentChange(groups, 'height'), null);
  assert.equal(
    percentChange(
      [{ date: new Date(), metrics: { weight: 0 } }, groups[0]],
      'weight',
    ),
    null,
  );
});

test('mídia temporária pertence ao arquivo solicitado e fica na API configurada', () => {
  const path = '/midia/4?t=' + 'a'.repeat(43);
  assert.equal(mediaLink(path, 4), path);
  assert.throws(() => mediaLink(path, 5));
  for (const invalid of [
    'https://fora.example' + path,
    '//fora.example' + path,
    path.replace('/4', '/../4'),
    path.replace('/4', '/04'),
    path.slice(0, -1),
    path + '&t=outro',
    path + '#extra',
  ])
    assert.throws(() => mediaLink(invalid, 4));
});

test('trocar de academia não reativa o destino anterior após a permissão nativa', async () => {
  const writes = [];
  const devices = deviceBindings(async (...args) => {
    writes.push(args);
  });
  const first = devices.open('A');
  const token = Promise.withResolvers();
  const permission = first.register(() => token.promise);
  await first.close();
  const second = devices.open('B');
  await second.register(async () => ({ expoToken: 'aparelho' }));
  token.resolve({ expoToken: 'aparelho' });
  await permission;
  await Promise.all([second.close(), second.close()]);
  assert.deepEqual(writes, [
    ['B', 'aparelho', true],
    ['B', 'aparelho', false],
  ]);
});

test('a saída aguarda o cadastro em curso e desativa o mesmo token', async () => {
  const writes = [];
  const inFlight = Promise.withResolvers();
  const started = Promise.withResolvers();
  const devices = deviceBindings(async (...args) => {
    writes.push(args);
    if (args[2]) {
      started.resolve();
      await inFlight.promise;
    }
  });
  const current = devices.open('A');
  const pending = current.register(async () => ({ expoToken: 't' }));
  await started.promise;
  const signOut = current.close();
  inFlight.resolve();
  await Promise.all([pending, signOut]);
  assert.deepEqual(writes, [
    ['A', 't', true],
    ['A', 't', false],
  ]);
});

test('a troca ou perda de permissão remove o token anterior', async () => {
  const writes = [];
  const current = deviceBindings(async (...args) => {
    writes.push(args);
  }).open('A');
  for (const token of ['x', 'x', 'y', null]) {
    await current.register(async () => (token ? { expoToken: token } : null));
  }
  await current.close();
  assert.deepEqual(writes, [
    ['A', 'x', true],
    ['A', 'x', false],
    ['A', 'y', true],
    ['A', 'y', false],
  ]);
});

test('paginação não transfere o histórico todo nem perde a contagem global', async () => {
  const queries = [];
  const result = await loadInboxPage(4, async (query) => {
    queries.push(query);
    return {
      total: 150,
      naoLidas: 33,
      items: [{ id: 85, lida: true, criadoEm: '2026-12-01T13:00:00Z' }],
    };
  });
  assert.deepEqual(queries, ['?page=4&pageSize=20']);
  assert.equal(result.unreadCount, 33);
  assert.equal(result.pageCount, 8);
  assert.equal(result.notifications[0].id, '85');
  assert.equal(result.notifications[0].read, true);
});

test('apagar o último aviso corrige a página sem percorrer as anteriores', async () => {
  const queries = [];
  const result = await loadInboxPage(4, async (query) => {
    queries.push(query);
    return { total: 40, naoLidas: 0, items: [] };
  });
  assert.deepEqual(queries, ['?page=4&pageSize=20', '?page=1&pageSize=20']);
  assert.equal(result.page, 1);
  const empty = await loadInboxPage(5, async () => ({
    total: 0,
    naoLidas: 0,
    items: [],
  }));
  assert.equal(empty.page, 0);
  assert.equal(empty.pageCount, 0);
  await assert.rejects(
    loadInboxPage(-1, () => assert.fail()),
    /inválida/,
  );
});

test('a autorização mensal e o checkout avulso não trocam links', () => {
  for (const host of ['www.mercadopago.com.br', 'sandbox.mercadopago.com']) {
    const url = `https://${host}/subscriptions/checkout?preapproval_id=tr_123-A`;
    assert.equal(authorizationLink(url), url);
    assert.throws(() => paymentLink(url));
    for (const invalida of [
      url.replace('https:', 'http:'),
      url.replace(host, host + '.invalid'),
      url.replace(host, 'a@' + host),
      url.replace(host, host + ':444'),
      url + '#fim',
      url + '&preapproval_id=a',
      url.replace('tr_123-A', ''),
      url.replace('subscriptions/checkout', 'checkout/'),
      url.replace('preapproval_id', 'pref_id'),
      url + '&pref_id=x',
      url.replace('tr_123-A', 'tr%2F123'),
    ])
      assert.throws(() => authorizationLink(invalida));
  }
});
