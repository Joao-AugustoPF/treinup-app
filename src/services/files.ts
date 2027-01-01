import { academyPath, request } from '../api/client';
import { apiBase } from '../api/config';
import { mediaLink } from './mediaLink';

export async function mediaUrl(
  academyId: number,
  id: number,
  signal?: AbortSignal,
) {
  const { url } = await request<{ url: string }>(
    academyPath(academyId, `/arquivos/${id}/link`),
    { signal },
  );
  return apiBase + mediaLink(url, id);
}

export async function uploadImage(
  academyId: number,
  uri: string,
  encodedType?: 'image/jpeg',
) {
  const response = await fetch(uri);
  if (!response.ok) throw new Error('A imagem não pôde ser aberta.');
  const blob = await response.blob();
  if (!blob.size || blob.size > 10 * 1024 * 1024)
    throw new Error('Escolha uma imagem de até 10 MB.');
  // O Android pode devolver um blob sem MIME até para um JPEG gerado pelo app.
  const body =
    encodedType && blob.type !== encodedType
      ? blob.slice(0, blob.size, encodedType)
      : blob;
  const { id } = await request<{ id: number }>(
    academyPath(academyId, '/arquivos'),
    { method: 'POST', body },
  );
  return id;
}
