import type { Api } from '../api/types';

const pageSize = 20;
type Load = (query: string) => Promise<Api['PaginaAvisos']>;

function toNotification(n: Api['Aviso']) {
  return {
    id: String(n.id),
    type: n.tipo,
    title: n.titulo,
    message: n.mensagem,
    read: n.lida,
    ...(n.publicacaoId &&
    Number.isSafeInteger(n.publicacaoId) &&
    n.publicacaoId > 0
      ? { postId: n.publicacaoId }
      : {}),
    createdAt: new Date(n.criadoEm),
  };
}

export async function loadInboxPage(requested: number, load: Load) {
  if (!Number.isSafeInteger(requested) || requested < 0) {
    throw new Error('Página de avisos inválida.');
  }
  const read = (page: number) =>
    load('?page=' + page + '&pageSize=' + pageSize);
  let data = await read(requested);

  // Se a última página ficou vazia após uma exclusão, volte à última disponível.
  const last = Math.max(0, Math.ceil(data.total / pageSize) - 1);
  const page = Math.min(requested, last);
  if (page !== requested && data.total > 0) data = await read(page);
  return {
    page,
    pageCount: Math.ceil(data.total / pageSize),
    unreadCount: data.naoLidas,
    notifications: data.items.map(toNotification),
  };
}

type InboxPage = Awaited<ReturnType<typeof loadInboxPage>>;

export async function unreadInteractions(
  page: InboxPage,
  loadUnread: () => Promise<Api['Aviso'][]>,
) {
  const pending = page.notifications.filter((item) => !item.read);
  // A contagem da caixa é global. Só consultamos pendências se faltarem itens na página.
  const all =
    pending.length === page.unreadCount
      ? pending
      : (await loadUnread()).map(toNotification);
  const byId = new Map(
    all
      .filter((item) => !item.read && item.postId)
      .map((item) => [item.id, item]),
  );
  return Array.from(byId.values());
}

export function unreadLabel(count: number) {
  if (count < 1) return undefined;
  return count > 99 ? '99+' : String(count);
}
