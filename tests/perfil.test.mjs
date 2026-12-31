import test from 'node:test';
import assert from 'node:assert/strict';
import {
  birth,
  cep,
  digits,
  isoBirth,
  lookupCep,
  phone,
} from '../src/features/profile/format.ts';

test('máscaras limitam os dígitos e aceitam entradas parciais', () => {
  assert.equal(digits('(11) 91234-5678'), '11912345678');
  assert.equal(phone('11912345678'), '(11) 91234-5678');
  assert.equal(phone('1134567890'), '(11) 3456-7890');
  assert.equal(phone('11'), '11');
  assert.equal(cep('01310100abc9'), '01310-100');
  assert.equal(cep('013'), '013');
  assert.equal(birth('29022000'), '29/02/2000');
});
test('datas impossíveis e futuras não são convertidas', () => {
  assert.equal(isoBirth('29/02/2000'), '2000-02-29');
  assert.equal(isoBirth('29/02/2001'), undefined);
  assert.equal(isoBirth('31/04/2000'), undefined);
  assert.equal(isoBirth('01/01/9999'), undefined);
  assert.equal(isoBirth('01/01/'), undefined);
});
test('consulta CEP valida entrada, resposta e falhas sem rede', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: async () => ({
      logradouro: 'Rua A',
      bairro: 'Centro',
      localidade: 'Cidade',
      uf: 'SP',
    }),
  }));
  await assert.rejects(lookupCep('123'), /8 dígitos/);
  assert.equal(fetchMock.mock.callCount(), 0);
  assert.deepEqual(await lookupCep('01310-100'), {
    street: 'Rua A',
    district: 'Centro',
    city: 'Cidade',
    state: 'SP',
  });
  assert.match(fetchMock.mock.calls[0].arguments[0], /01310100\/json/);
  fetchMock.mock.mockImplementation(async () => ({
    ok: true,
    json: async () => ({ erro: true }),
  }));
  await assert.rejects(lookupCep('00000000'), /não encontrado/);
  fetchMock.mock.mockImplementation(async () => ({ ok: false }));
  await assert.rejects(lookupCep('01310100'), /consultar/);
});
