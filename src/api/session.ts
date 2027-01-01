import {
  AuthRequest,
  CodeChallengeMethod,
  ResponseType,
  Prompt,
  TokenTypeHint,
  TokenError,
  TokenResponse,
  exchangeCodeAsync,
  refreshAsync,
  revokeAsync,
} from 'expo-auth-session';
import { fetch as nativeFetch } from 'expo/fetch';
import { authorizeStudent, type StudentCredentials } from './studentLogin';
import * as WebBrowser from 'expo-web-browser';
import { secureStore } from '../utils/secureStore';
import { browser, clientId, issuer, redirectUri, webOrigin } from './config';

const prefix = issuer + '/protocol/openid-connect';
const endpoints = {
  authorizationEndpoint: prefix + '/auth',
  tokenEndpoint: prefix + '/token',
  revocationEndpoint: prefix + '/revoke',
};
const storageKey = 'treinopp.refresh.v1';
let access: TokenResponse | undefined;
let refreshing: Promise<string | null> | undefined;
let generation = 0;
let lastWrite = Promise.resolve();
// Ordena remoção e gravação mesmo que o usuário saia durante a renovação.
function persist(operation: () => Promise<void>) {
  const task = lastWrite.then(operation, operation);
  lastWrite = task;
  return task;
}
const listeners = new Set<() => void>();

export function onSessionEnd(reset: () => void) {
  listeners.add(reset);
  return () => {
    listeners.delete(reset);
  };
}

async function clearSession() {
  generation++;
  access = undefined;
  refreshing = undefined;
  for (const reset of listeners) reset();
  await persist(() => secureStore.remove(storageKey));
}

async function save(tokens: TokenResponse, expected: number) {
  if (generation !== expected) return null;
  if (!tokens.accessToken) throw new Error('Resposta de acesso inválida.');
  const refresh = tokens.refreshToken;
  if (refresh) await persist(() => secureStore.set(storageKey, refresh));
  if (generation !== expected) return null;
  access = tokens;
  return tokens.accessToken;
}

async function renew() {
  const version = generation;
  const refreshToken = await secureStore.get(storageKey);
  if (!refreshToken || version !== generation) return null;
  try {
    return await save(
      await refreshAsync({ clientId, refreshToken }, endpoints),
      version,
    );
  } catch (err) {
    if (err instanceof TokenError && err.code === 'invalid_grant') {
      if (generation === version) await clearSession();
      return null;
    }
    // Uma falha de rede não deve apagar a sessão do dispositivo.
    throw new Error('Não foi possível renovar a sessão. Confira sua conexão.');
  }
}

export async function accessToken(rejected?: string) {
  if (
    access &&
    access.accessToken !== rejected &&
    TokenResponse.isTokenFresh(access, -30)
  ) {
    return access.accessToken;
  }
  if (!refreshing) {
    const pending = renew().finally(() => {
      if (refreshing === pending) refreshing = undefined;
    });
    refreshing = pending;
  }
  return refreshing;
}

export type LoginMode = 'login' | 'register' | 'recover';
async function webAuthorization(auth: AuthRequest, mode: LoginMode) {
  const action = {
    login: 'auth',
    register: 'registrations',
    recover: 'forgot-credentials',
  }[mode];
  const result = await auth.promptAsync({
    ...endpoints,
    authorizationEndpoint: prefix + '/' + action,
  });
  if (result.type === 'cancel' || result.type === 'dismiss') return null;
  if (
    result.type !== 'success' ||
    !result.params.code ||
    result.params.state !== auth.state ||
    (result.params.iss && result.params.iss !== issuer)
  ) {
    throw new Error('Não foi possível confirmar o retorno do login.');
  }
  return result.params.code;
}

export async function signIn(
  mode: LoginMode,
  credentials?: StudentCredentials,
) {
  const native = !browser && mode === 'login';
  if (native && !credentials)
    throw new Error('Informe seu e-mail e sua senha.');
  const version = ++generation;
  const auth = new AuthRequest({
    clientId,
    redirectUri,
    scopes: [
      'openid',
      'profile',
      'email',
      ...(native ? ['offline_access'] : []),
    ],
    usePKCE: true,
    prompt: native ? Prompt.Login : undefined,
    codeChallengeMethod: CodeChallengeMethod.S256,
    responseType: ResponseType.Code,
  });
  const code =
    native && credentials
      ? await authorizeStudent(
          nativeFetch,
          issuer,
          await auth.makeAuthUrlAsync(endpoints),
          auth.state,
          credentials,
        )
      : await webAuthorization(auth, mode);
  if (!code || version !== generation) return false;
  if (!auth.codeVerifier)
    throw new Error('Verificação de acesso indisponível.');
  const tokens = await exchangeCodeAsync(
    {
      clientId,
      redirectUri,
      code,
      extraParams: { code_verifier: auth.codeVerifier },
    },
    endpoints,
  );
  if (!tokens.refreshToken)
    throw new Error('O login não autorizou a renovação de sessão.');
  return Boolean(await save(tokens, version));
}

const logoutActions = new Set<() => Promise<void>>();
export function beforeLogout(action: () => Promise<void>) {
  logoutActions.add(action);
  return () => {
    logoutActions.delete(action);
  };
}
export async function signOut() {
  const cleanup = await Promise.allSettled(
    [...logoutActions].map((action) => action()),
  );
  let refresh: string | null = null;
  try {
    refresh = await secureStore.get(storageKey);
  } finally {
    await clearSession();
  }
  const revoke = refresh
    ? revokeAsync(
        { clientId, token: refresh, tokenTypeHint: TokenTypeHint.RefreshToken },
        endpoints,
      )
    : Promise.resolve(true);
  if (!browser) {
    const revoked = await revoke;
    if (!revoked || cleanup.some((r) => r.status === 'rejected')) {
      throw new Error(
        'Você saiu do app, mas a desconexão no servidor não foi confirmada.',
      );
    }
    return;
  }
  const callback = webOrigin + '/auth/jwt/sign-in/';
  const params = new URLSearchParams({
    client_id: clientId,
    post_logout_redirect_uri: callback,
  });
  const [revoked, ended] = await Promise.allSettled([
    revoke,
    WebBrowser.openAuthSessionAsync(
      prefix + '/logout?' + params.toString(),
      callback,
    ),
  ]);
  if (
    cleanup.some((r) => r.status === 'rejected') ||
    revoked.status === 'rejected' ||
    !revoked.value ||
    ended.status === 'rejected' ||
    ended.value.type !== 'success'
  ) {
    throw new Error(
      'Você saiu do aplicativo. Confira também a saída no navegador.',
    );
  }
}
