import { academyPath, request } from '../api/client';
import type { Api } from '../api/types';
import { paymentLink } from './paymentLink';

export type Invoice = Api['Mensalidade'];

export function invoices(
  academyId: number,
  studentId: number,
  page: number,
  signal?: AbortSignal,
) {
  return request<Api['PaginaMensalidade']>(
    academyPath(
      academyId,
      `/alunos/${studentId}/mensalidades?pageSize=5&page=${page}`,
    ),
    { signal },
  );
}

export function payments(
  academyId: number,
  invoiceId: number,
  signal?: AbortSignal,
) {
  return request<Api['PaginaPagamento']>(
    academyPath(academyId, `/mensalidades/${invoiceId}/pagamentos`),
    { signal },
  );
}

export async function checkout(academyId: number, invoiceId: number) {
  const result = await request<{ url: string }>(
    academyPath(academyId, `/mensalidades/${invoiceId}/checkout`),
    { method: 'POST', idempotencyKey: `checkout-${academyId}-${invoiceId}` },
  );
  return paymentLink(result.url);
}

export type Recurring = Api['RecorrenciaMercadoPago'];

function recurringPath(academyId: number, id: number) {
  return academyPath(academyId, `/assinaturas/${id}/recorrencia`);
}

export function recurring(academyId: number, id: number, signal: AbortSignal) {
  return request<Recurring>(recurringPath(academyId, id), { signal });
}

export function startRecurring(academyId: number, id: number) {
  return request<Recurring>(recurringPath(academyId, id), { method: 'POST' });
}

export function cancelRecurring(academyId: number, id: number) {
  return request<void>(recurringPath(academyId, id), { method: 'DELETE' });
}
