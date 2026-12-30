import { academyPath, request } from '../api/client';
import type { Api, Page } from '../api/types';
import { mediaUrl, uploadImage } from './files';

const feed = (gym: string) => academyPath(gym, '/comunidade/publicacoes');
const instructors = (gym: string) =>
  academyPath(gym, '/comunidade/treinadores');

const roles: Record<string, string> = {
  admin: 'Administração',
  treinador: 'Treinador',
  aluno: 'Aluno',
  recepcao: 'Recepção',
};
const photo = (gym: string, id: number | null | undefined) =>
  id ? mediaUrl(Number(gym), id) : undefined;

async function post(gym: string, data: Api['Publicacao']) {
  const [image, media] = await Promise.all([
    photo(gym, data.autor.fotoId),
    photo(gym, data.midiaId),
  ]);
  return {
    id: String(data.id),
    content: data.conteudo,
    mediaId: data.midiaId,
    mediaUrl: media,
    createdAt: data.criadoEm,
    author: {
      name: data.autor.nome,
      image,
      role: roles[data.autor.papel] ?? data.autor.papel,
    },
    likes: data.curtidas,
    isLiked: data.curtida,
    authorId: String(data.autor.usuarioId),
  };
}
export type Post = Awaited<ReturnType<typeof post>>;
export type Trainer = {
  id: string;
  name: string;
  image?: string;
  following: boolean;
};

export async function communityPosts(
  gym: string,
  page = 0,
  signal?: AbortSignal,
) {
  const response = await request<Page<Api['Publicacao']>>(
    feed(gym) + '?pageSize=20&page=' + page,
    { signal },
  );
  return {
    items: await Promise.all(response.items.map((item) => post(gym, item))),
    total: response.total,
  };
}

export async function featuredTrainers(
  gym: string,
  signal?: AbortSignal,
): Promise<Trainer[]> {
  const response = await request<Page<Api['TreinadorDestaque']>>(
    instructors(gym) + '?pageSize=20',
    { signal },
  );
  return Promise.all(
    response.items.map(async (item) => ({
      id: String(item.id),
      name: item.nome,
      image: await photo(gym, item.fotoId),
      following: item.seguindo,
    })),
  );
}

export function follow(gym: string, item: Trainer) {
  return request<void>(instructors(gym) + '/' + item.id + '/seguimento', {
    method: item.following ? 'DELETE' : 'PUT',
  });
}

export async function likePost(gym: string, item: Post) {
  const updated = await request<Api['Publicacao']>(
    feed(gym) + '/' + item.id + '/curtida',
    { method: item.isLiked ? 'DELETE' : 'PUT' },
  );
  return post(gym, updated);
}

export async function savePost(
  gym: string,
  content: string,
  uri?: string,
  existing?: Post,
  notify = false,
) {
  const media =
    uri && uri === existing?.mediaUrl
      ? existing.mediaId
      : uri
        ? await uploadImage(Number(gym), uri)
        : undefined;
  const updated = await request<Api['Publicacao']>(
    feed(gym) + (existing ? '/' + existing.id : ''),
    {
      method: existing ? 'PATCH' : 'POST',
      body: {
        conteudo: content.trim(),
        midiaId: media ?? undefined,
        ...(!existing && { notificar: notify }),
      },
    },
  );
  return post(gym, updated);
}

export function deletePost(gym: string, id: string) {
  return request<void>(feed(gym) + '/' + id, { method: 'DELETE' });
}
