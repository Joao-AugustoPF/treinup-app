// Desafio de senha do nosso realm. Só o app nativo usa este caminho.
// Nenhum HTML é executado, nenhum redirecionamento é seguido e a sessão é efêmera.
export type StudentCredentials = { email: string; password: string };

type Send = (
  url: string,
  options: {
    method: 'GET' | 'POST';
    signal: AbortSignal;
    redirect: 'manual';
    credentials: 'omit';
    headers: Record<string, string>;
    body?: string;
  },
) => Promise<Pick<Response, 'headers' | 'status' | 'text'>>;

export class LoginError extends Error {}
const client = 'treinopp-app';
const callback = 'treinopp://auth/callback';

function invalid(): never {
  throw new LoginError('Não foi possível confirmar o acesso. Tente novamente.');
}

function only(params: URLSearchParams, key: string) {
  const values = params.getAll(key);
  if (values.length !== 1 || !values[0]) invalid();
  return values[0];
}

function atEndpoint(raw: string, expected: string) {
  if (raw.split('?')[0] !== expected || raw.includes('#')) invalid();
  return new URL(raw).searchParams;
}

function passwordAction(html: string, issuer: string) {
  const form = html.match(/<form\s[^>]*\bid="kc-form-login"[^>]*>/i)?.[0];
  const url = form?.match(/\saction="([^"]+)"/i)?.[1].replaceAll('&amp;', '&');
  if (!url || !form?.match(/\smethod="post"/i)) invalid();
  const query = atEndpoint(url, issuer + '/login-actions/authenticate');
  if (only(query, 'client_id') !== client) invalid();
  for (const field of ['session_code', 'execution', 'tab_id'])
    only(query, field);
  return url;
}

function checkStatus(status: number) {
  if (status === 429) {
    throw new LoginError(
      'Muitas tentativas. Aguarde um pouco e tente novamente.',
    );
  }
  if (status >= 500) {
    throw new LoginError('Login indisponível no momento. Tente novamente.');
  }
}

export async function authorizeStudent(
  send: Send,
  issuer: string,
  authorizationUrl: string,
  state: string,
  { email, password }: StudentCredentials,
): Promise<string> {
  const start = atEndpoint(
    authorizationUrl,
    issuer + '/protocol/openid-connect/auth',
  );
  if (
    only(start, 'client_id') !== client ||
    only(start, 'redirect_uri') !== callback ||
    only(start, 'state') !== state ||
    only(start, 'response_type') !== 'code' ||
    only(start, 'code_challenge_method') !== 'S256' ||
    !/^[\w-]{43}$/.test(only(start, 'code_challenge'))
  )
    invalid();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  const isolated = {
    signal: controller.signal,
    redirect: 'manual',
    credentials: 'omit',
  } as const;
  try {
    const challenge = await send(authorizationUrl, {
      ...isolated,
      method: 'GET',
      headers: { Accept: 'text/html' },
    });
    checkStatus(challenge.status);
    if (
      challenge.status !== 200 ||
      !challenge.headers.get('content-type')?.startsWith('text/html')
    )
      invalid();
    const action = passwordAction(await challenge.text(), issuer);
    // Só o cookie desta tentativa pode acompanhar a senha, sem reaproveitar SSO.
    const session = challenge.headers
      .get('set-cookie')
      ?.match(/(?:^|,\s*)(AUTH_SESSION_ID=[^,;\s]+)/)?.[1];
    if (!session) invalid();
    const reply = await send(action, {
      ...isolated,
      method: 'POST',
      headers: {
        Accept: 'text/html',
        'Content-Type': 'application/x-www-form-urlencoded',
        Cookie: session,
      },
      body: new URLSearchParams({
        username: email.trim(),
        password,
        credentialId: '',
      }).toString(),
    });
    checkStatus(reply.status);
    if (reply.status === 200 || reply.status === 401) {
      const html = await reply.text();
      if (html.includes('id="kc-form-login"')) {
        throw new LoginError('E-mail ou senha incorretos.');
      }
      throw new LoginError(
        'Sua conta exige outra verificação. Fale com a equipe da academia.',
      );
    }
    if (reply.status !== 302 && reply.status !== 303) invalid();
    const redirect = reply.headers.get('location');
    if (!redirect) invalid();
    const result = atEndpoint(redirect, callback);
    if (
      result.has('error') ||
      only(result, 'state') !== state ||
      only(result, 'iss') !== issuer
    )
      invalid();
    return only(result, 'code');
  } finally {
    clearTimeout(timer);
  }
}
