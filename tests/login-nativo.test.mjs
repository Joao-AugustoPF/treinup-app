import assert from 'node:assert/strict';
import test from 'node:test';
import { authorizeStudent, LoginError } from '../src/api/studentLogin.ts';

const issuer = 'https://login.example.org/realms/treinopp';
const callback = 'treinopp://auth/callback';
const state = 'estado-do-dispositivo';
const auth =
  issuer +
  '/protocol/openid-connect/auth?' +
  new URLSearchParams({
    client_id: 'treinopp-app',
    redirect_uri: callback,
    response_type: 'code',
    code_challenge_method: 'S256',
    code_challenge: 'a'.repeat(43),
    state,
    scope: 'openid profile email',
    prompt: 'login',
  });
const action =
  issuer +
  '/login-actions/authenticate?session_code=s1&execution=etapa&client_id=treinopp-app&tab_id=t1';
const student = { email: 'teste+aluno@example.org', password: ' a+ç&B! ' };
const result =
  callback + '?' + new URLSearchParams({ code: 'codigo', iss: issuer, state });

function challenge(url = action) {
  return new Response(
    '<form id="kc-form-login" action="' +
      url.replaceAll('&', '&amp;') +
      '" method="post"></form>',
    {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'set-cookie':
          'OUTRO=x; Path=/, AUTH_SESSION_ID=sessao.segura; HttpOnly; Secure, KC_RESTART=privado; Path=/',
      },
    },
  );
}
const redirect = (location) =>
  new Response(null, { status: 302, headers: { location } });
const login = (run, url = auth) =>
  authorizeStudent(run, issuer, url, state, student);

test('apenas o Keycloak recebe a senha e o retorno do app nunca vira outra requisição', async () => {
  const sequence = [];
  const value = await login(async (url, init) => {
    sequence.push(url);
    assert.equal(init.redirect, 'manual');
    assert.equal(init.credentials, 'omit');
    if (url === auth) return challenge();
    assert.equal(init.method, 'POST');
    assert.equal(init.headers.Cookie, 'AUTH_SESSION_ID=sessao.segura');
    const form = new URLSearchParams(init.body);
    assert.equal(form.get('username'), student.email);
    assert.equal(form.get('password'), student.password);
    assert.equal(form.has('grant_type'), false);
    return redirect(result);
  });
  assert.equal(value, 'codigo');
  assert.deepEqual(sequence, [auth, action]);
});

test('recusa enviar a senha a outro domínio, fluxo, caminho ou cliente', async () => {
  for (const destination of [
    action.replace('login.', 'externo.'),
    action.replace('https:', 'http:'),
    action.replace('login.', 'x@login.'),
    action.replace('authenticate', 'reset-credentials'),
    action.replace('treinopp-app', 'treinopp-web'),
    action + '&client_id=treinopp-web',
    action.replace('session_code=s1', 'outra=s1'),
    action + '#fragmento',
  ]) {
    let calls = 0;
    await assert.rejects(
      login(async () => {
        calls++;
        return challenge(destination);
      }),
      LoginError,
    );
    assert.equal(calls, 1);
  }
  for (const url of [
    auth.replace('S256', 'plain'),
    auth.replace('login.', 'externo.'),
    auth.replace('treinopp-app', 'treinopp-web'),
  ]) {
    let calls = 0;
    await assert.rejects(
      login(async () => {
        calls++;
        return challenge();
      }, url),
      LoginError,
    );
    assert.equal(calls, 0);
  }
});

test('exige o retorno exato com estado, emissor e código únicos', async () => {
  for (const destination of [
    result.replace('treinopp:', 'https:'),
    result.replace('callback', 'outra'),
    result.replace(state, 'invalido'),
    result.replace('login.', 'externo.'),
    result + '&code=outro',
    result + '&error=access_denied',
    result + '#erro',
    callback + '?code=sem-estado',
    result.replace('iss=', 'outro='),
  ]) {
    await assert.rejects(
      login(async (url) =>
        url === auth ? challenge() : redirect(destination),
      ),
      LoginError,
    );
  }
});

test('falhas de autenticação e limite de tentativas não expõem os dados digitados', async () => {
  for (const [response, message] of [
    [challenge(), /e-mail ou senha/i],
    [new Response(null, { status: 429 }), /tentativas/i],
    [new Response('<form id="kc-otp-login-form"></form>'), /verificação/i],
  ]) {
    await assert.rejects(
      login(async (url) => (url === auth ? challenge() : response)),
      (err) => {
        assert.ok(err instanceof LoginError);
        assert.match(err.message, message);
        assert.ok(!err.message.includes(student.password));
        return true;
      },
    );
  }
});
