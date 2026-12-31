import { Platform } from 'react-native';

function endpoint(value: string | undefined, fallback: string) {
  const configured = value?.trim() || (__DEV__ ? fallback : '');
  if (!configured)
    throw new Error('Configure os servidores do TreinOPP antes de iniciar.');
  const url = new URL(configured);
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  if (
    url.username ||
    url.password ||
    url.hash ||
    url.search ||
    (url.protocol !== 'https:' &&
      !(url.protocol === 'http:' && __DEV__ && loopback))
  ) {
    throw new Error('Endereço de servidor inválido.');
  }
  return configured.replace(/\/+$/, '');
}

export const apiBase = endpoint(
  process.env.EXPO_PUBLIC_TREINOPP_API,
  'http://127.0.0.1:18980',
);
export const issuer = endpoint(
  process.env.EXPO_PUBLIC_TREINOPP_ISSUER,
  'http://127.0.0.1:18981/realms/treinopp',
);
export const registrationOpen =
  (process.env.EXPO_PUBLIC_TREINOPP_CADASTRO ?? 'aberto') === 'aberto';
export const browser = Platform.OS === 'web';
export const clientId = browser ? 'treinopp-web' : 'treinopp-app';
export const webOrigin =
  browser && typeof window !== 'undefined'
    ? window.location.origin
    : 'http://127.0.0.1:8082';
export const redirectUri = browser
  ? webOrigin + '/api/auth/callback/'
  : 'treinopp://auth/callback';
