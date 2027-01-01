import { apiBase } from './config';
import { accessToken } from './session';
import type { Page } from './types';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: unknown;
  idempotencyKey?: string;
  signal?: AbortSignal;
};

export function academyPath(id: string | number, path = '') {
  if (!/^[1-9]\d*$/.test(String(id)))
    throw new Error('Selecione uma academia válida.');
  return '/academias/' + id + path;
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const call = async (token: string | null) => {
    if (!token)
      throw new ApiError(
        401,
        'sessao_expirada',
        'Entre novamente para continuar.',
      );
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const abort = () => controller.abort();
    options.signal?.addEventListener('abort', abort);
    if (options.signal?.aborted) abort();
    try {
      const isFile = options.body instanceof Blob;
      const response = await fetch(apiBase + '/v1' + path, {
        method: options.method ?? 'GET',
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/json',
          ...(options.body !== undefined && {
            'Content-Type': isFile
              ? (options.body as Blob).type || 'application/octet-stream'
              : 'application/json',
          }),
          ...(options.idempotencyKey && {
            'Idempotency-Key': options.idempotencyKey,
          }),
        },
        body: isFile ? (options.body as Blob) : JSON.stringify(options.body),
        signal: controller.signal,
      });
      const text = await response.text();
      const data =
        text &&
        response.headers.get('content-type')?.includes('application/json')
          ? JSON.parse(text)
          : undefined;
      if (!response.ok) {
        throw new ApiError(
          response.status,
          data?.code ?? 'erro_http',
          data?.message ?? 'Não foi possível concluir a operação.',
        );
      }
      return data as T;
    } catch (error) {
      if (error instanceof ApiError || options.signal?.aborted) throw error;
      throw new ApiError(
        0,
        'conexao',
        'Falha de conexão. Confira a rede e tente novamente.',
      );
    } finally {
      clearTimeout(timeout);
      options.signal?.removeEventListener('abort', abort);
    }
  };
  const token = await accessToken();
  try {
    return await call(token);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || !token)
      throw error;
    return call(await accessToken(token));
  }
}

export async function pages<T>(path: string, signal?: AbortSignal) {
  return (await collectPages<Page<T>>(path, signal)).items;
}

export async function collectPages<P extends Page<unknown>>(
  path: string,
  signal?: AbortSignal,
) {
  const prefix = path + (path.includes('?') ? '&' : '?') + 'pageSize=100&page=';
  const result = await request<P>(prefix + 0, { signal });
  for (let page = 1; result.items.length < result.total; page++) {
    const next = await request<P>(prefix + page, { signal });
    if (!next.items.length) break;
    result.items.push(...next.items);
  }
  return result;
}
