import { academyPath, pages, request } from '../api/client';
import type { Api, Page } from '../api/types';
import { mediaUrl } from './files';

export type Post = Api['Publicacao'] & {
  image?: string;
  imageUnavailable?: boolean;
};
export type Trainer = Api['TreinadorDestaque'];

export async function communityPosts(
  academy: string,
  page: number,
  signal?: AbortSignal,
) {
  const result = await request<Page<Api['Publicacao']>>(
    academyPath(academy, '/comunidade/publicacoes?pageSize=20&page=' + page),
    { signal },
  );
  const items: Post[] = await Promise.all(
    result.items.map(async (item) => {
      if (!item.midiaId) return item;
      try {
        return {
          ...item,
          image: await mediaUrl(Number(academy), item.midiaId, signal),
        };
      } catch (error) {
        if (signal?.aborted) throw error;
        return { ...item, imageUnavailable: true };
      }
    }),
  );
  return { items, total: result.total };
}

export function featuredTrainers(academy: string, signal?: AbortSignal) {
  return pages<Trainer>(
    academyPath(academy, '/comunidade/treinadores'),
    signal,
  );
}

export function follow(academy: string, trainer: Trainer) {
  return request<void>(
    academyPath(
      academy,
      '/comunidade/treinadores/' + trainer.id + '/seguimento',
    ),
    {
      method: trainer.seguindo ? 'DELETE' : 'PUT',
    },
  );
}

export function likePost(academy: string, post: Post) {
  return request<Api['Publicacao']>(
    academyPath(academy, '/comunidade/publicacoes/' + post.id + '/curtida'),
    {
      method: post.curtida ? 'DELETE' : 'PUT',
    },
  );
}

export async function publish(
  academy: string,
  caption: string,
  imageId: number,
) {
  const body: Api['NovaPublicacao'] = {
    conteudo: caption.trim(),
    midiaId: imageId,
  };
  return request<Api['Publicacao']>(
    academyPath(academy, '/comunidade/publicacoes'),
    { method: 'POST', body },
  );
}

export function completedWorkouts(
  academy: string,
  student: number,
  signal: AbortSignal,
) {
  return pages<Api['ResumoTreino']>(
    academyPath(academy, '/alunos/' + student + '/treinos'),
    signal,
  ).then((items) =>
    items
      .filter((w) => w.concluidoEm)
      .sort((a, b) => Date.parse(b.concluidoEm!) - Date.parse(a.concluidoEm!)),
  );
}

export function shareableWorkout(
  academy: string,
  id: number,
  signal: AbortSignal,
) {
  return request<Api['Treino']>(academyPath(academy, '/treinos/' + id), {
    signal,
  });
}

export type Blocked = Api['BloqueioSocial'];
export function blockedAuthors(academy: string, signal: AbortSignal) {
  return pages<Blocked>(academyPath(academy, '/comunidade/bloqueios'), signal);
}
export function blockAuthor(academy: string, id: number, block: boolean) {
  return request<void>(academyPath(academy, '/comunidade/bloqueios/' + id), {
    method: block ? 'PUT' : 'DELETE',
  });
}
export function reportPost(academy: string, id: number) {
  return request<void>(
    academyPath(academy, '/comunidade/publicacoes/' + id + '/denuncia'),
    { method: 'PUT' },
  );
}
export function removePost(academy: string, id: number) {
  return request<void>(academyPath(academy, '/comunidade/publicacoes/' + id), {
    method: 'DELETE',
  });
}

export type Comment = Api['ComentarioSocial'];

function postPath(academy: string, id: number) {
  if (!Number.isSafeInteger(id) || id < 1)
    throw new Error('Publicação inválida.');
  return academyPath(academy, '/comunidade/publicacoes/' + id);
}

export function getPost(academy: string, id: number, signal: AbortSignal) {
  return request<Post>(postPath(academy, id), { signal });
}

export function comments(
  academy: string,
  id: number,
  page: number,
  signal: AbortSignal,
) {
  return request<Api['PaginaComentarioSocial']>(
    postPath(academy, id) + '/comentarios?pageSize=20&page=' + page,
    { signal },
  );
}

export function commentOnPost(
  academy: string,
  id: number,
  text: string,
  idempotencyKey: string,
) {
  const body: Api['NovoComentarioSocial'] = { conteudo: text.trim() };
  return request<Comment>(postPath(academy, id) + '/comentarios', {
    method: 'POST',
    body,
    idempotencyKey,
  });
}

export function removeComment(academy: string, post: number, id: number) {
  return request<void>(postPath(academy, post) + '/comentarios/' + id, {
    method: 'DELETE',
  });
}

export function reportComment(academy: string, post: number, id: number) {
  return request<void>(
    postPath(academy, post) + '/comentarios/' + id + '/denuncia',
    { method: 'PUT' },
  );
}
