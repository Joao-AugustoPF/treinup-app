import assert from 'node:assert/strict';
import test from 'node:test';
import { listenForInbox } from '../src/services/inboxTap.ts';

function tap(identifier, id, actionIdentifier = 'open') {
  return {
    actionIdentifier,
    notification: {
      request: {
        identifier,
        content: { data: { id, url: 'https://ignorar.invalid' } },
      },
    },
  };
}

function emitter(last) {
  let listener;
  return {
    DEFAULT_ACTION_IDENTIFIER: 'open',
    getLastNotificationResponse: () => last,
    clearLastNotificationResponse: () => {
      last = null;
    },
    addNotificationResponseReceivedListener(handle) {
      listener = handle;
      return {
        remove: () => {
          listener = null;
        },
      };
    },
    send: (response) => listener?.(response),
  };
}

test('o toque que iniciou o app abre uma vez após a seleção de vínculo', () => {
  const cold = tap('primeiro', 14);
  const source = emitter(cold);
  const opened = [];
  const open = (...args) => opened.push(args);
  const remove = listenForInbox(source, open);
  assert.deepEqual(opened, [[]]);
  assert.equal(source.getLastNotificationResponse(), null);
  source.send(cold);
  remove();
  source.send(tap('apos-sair', 15));
  const stop = listenForInbox(source, open);
  assert.equal(opened.length, 1);
  source.send(tap('outro', 16));
  assert.deepEqual(opened, [[], []]);
  stop();
});

test('ignora outras ações e dados sem um identificador válido de aviso', () => {
  const source = emitter(null);
  const remove = listenForInbox(source, () => assert.fail('abriu a caixa'));
  source.send(tap('outra-acao', 4, 'dismiss'));
  for (const id of [undefined, '42', 0, -1, 1.2, Number.MAX_SAFE_INTEGER + 1])
    source.send(tap('incorreto', id));
  remove();
});
