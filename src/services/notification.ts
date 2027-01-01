import { academyPath, pages, request } from '../api/client';
import type { Api } from '../api/types';

import { loadInboxPage, unreadInteractions } from './inboxPage';

const path = (academy: string, id?: string) =>
  academyPath(academy, '/notificacoes' + (id ? '/' + id : ''));

export async function inbox(
  academy: string,
  page: number,
  signal: AbortSignal,
) {
  const data = await loadInboxPage(page, (query) =>
    request<Api['PaginaAvisos']>(path(academy) + query, { signal }),
  );
  try {
    const interactions = await unreadInteractions(data, () =>
      pages<Api['Aviso']>(path(academy) + '?lida=false', signal),
    );
    return { ...data, interactions };
  } catch (failure) {
    if (signal.aborted) throw failure;
    // Um erro ao consultar as pendências não deve esconder a caixa já carregada.
    return { ...data, interactions: null };
  }
}
export function updateInbox(
  academy: string,
  method: 'PUT' | 'DELETE',
  id?: string,
) {
  return request<void>(path(academy, id), { method });
}
export function registerDevice(
  academy: string,
  token: string,
  enabled: boolean,
) {
  return request<void>(academyPath(academy, '/dispositivos'), {
    method: enabled ? 'PUT' : 'DELETE',
    body: { token },
  });
}
