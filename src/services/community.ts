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
