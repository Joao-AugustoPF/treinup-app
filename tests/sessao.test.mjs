import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = readFileSync(
  new URL('../src/api/session.ts', import.meta.url),
  'utf8',
);
const code = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
class TokenError extends Error {
  code = 'invalid_grant';
}

// Cada execução é uma inicialização do app. Só o cofre sobrevive ao fechamento.
function abrir(cofre, renovar) {
  const api = {};
  const store = {
    get: async (key) => cofre.get(key) ?? null,
    set: async (key, value) => cofre.set(key, value),
    remove: async (key) => cofre.delete(key),
  };
  const expo = {
    AuthRequest: class {
      constructor({ scopes }) {
        assert.ok(scopes.includes('offline_access'));
        this.codeVerifier = 'pkce';
      }
      async makeAuthUrlAsync() {
        return 'https://example.invalid';
      }
    },
    TokenResponse: { isTokenFresh: () => true },
    TokenError,
    CodeChallengeMethod: {},
    TokenTypeHint: {},
    Prompt: {},
    ResponseType: {},
    exchangeCodeAsync: async () => ({
      accessToken: 'primeiro',
      refreshToken: 'guardar',
    }),
    refreshAsync: renovar,
    revokeAsync: async ({ token }) => token === 'atualizado',
  };
  const modules = {
    'expo-auth-session': expo,
    'expo/fetch': {},
    'expo-web-browser': {},
    './config': {
      browser: false,
      clientId: 'treinopp-app',
      issuer: 'https://example.invalid',
    },
    './studentLogin': { authorizeStudent: async () => 'codigo' },
    '../utils/secureStore': { secureStore: store },
  };
  runInNewContext(code, { exports: api, require: (key) => modules[key] });
  return api;
}
test('fechar e abrir sem rede mantém a sessão e retoma uma só vez para chamadas concorrentes', async () => {
  const cofre = new Map();
  await abrir(cofre).signIn('login', {
    email: 'aluno@example.invalid',
    password: 'exemplo',
  });
  assert.deepEqual([...cofre.values()], ['guardar']);
  let tentativas = 0;
  const app = abrir(cofre, async ({ refreshToken }) => {
    assert.equal(refreshToken, 'guardar');
    if (!tentativas++) throw Error('sem conexão');
    return { accessToken: 'novo', refreshToken: 'atualizado' };
  });
  await assert.rejects(app.accessToken(), /conexão/);
  assert.deepEqual([...cofre.values()], ['guardar']);
  assert.deepEqual(await Promise.all([app.accessToken(), app.accessToken()]), [
    'novo',
    'novo',
  ]);
  assert.equal(tentativas, 2);
  assert.deepEqual([...cofre.values()], ['atualizado']);
  await app.signOut();
  assert.equal(cofre.size, 0);
  assert.equal(await app.accessToken(), null);
});
test('revogação confirmada encerra a sessão e remove o segredo do aparelho', async () => {
  const cofre = new Map();
  const app = abrir(cofre, async () => {
    throw new TokenError();
  });
  await app.signIn('login', {});
  let encerrou = 0;
  app.onSessionEnd(() => encerrou++);
  assert.equal(await app.accessToken('primeiro'), null);
  assert.equal(encerrou, 1);
  assert.equal(cofre.size, 0);
});
test('renovação tardia não restaura a conta depois de sair', async () => {
  const cofre = new Map([['treinopp.refresh.v1', 'atualizado']]);
  const gate = Promise.withResolvers();
  const app = abrir(cofre, () => gate.promise);
  const renovacao = app.accessToken();
  await app.signOut();
  gate.resolve({ accessToken: 'velho', refreshToken: 'ignorar' });
  assert.equal(await renovacao, null);
  assert.equal(cofre.size, 0);
});
