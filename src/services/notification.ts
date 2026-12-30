import { academyPath, request } from '../api/client';
import type { Api } from '../api/types';

import { loadInboxPage } from './inboxPage';

const path = (academy: string, id?: string) =>
  academyPath(academy, '/notificacoes' + (id ? '/' + id : ''));

export function inbox(academy: string, page: number, signal: AbortSignal) {
  return loadInboxPage(page, (query) =>
    request<Api['PaginaAvisos']>(path(academy) + query, { signal }),
  );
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
