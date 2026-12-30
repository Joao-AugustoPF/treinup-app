import { academyPath, request } from '../api/client';
import type { Api, Membership, User } from '../api/types';
import { mediaUrl } from './files';

type Profile = Api['Perfil'];

export type ProfilePatch = {
  nome?: string;
  fotoId?: number | null;
  telefone?: string;
  dataNascimento?: string;
  endereco?: Api['EnderecoCadastro'];
  preferencias?: Partial<Profile['preferencias']>;
  privacidade?: Partial<Profile['privacidade']>;
};

export async function userProfile(
  user: User,
  membership: Membership,
  update?: ProfilePatch,
  signal?: AbortSignal,
) {
  const { academiaId, papeis } = membership;
  const profile = await request<Profile>(academyPath(academiaId, '/perfil'), {
    method: update ? 'PATCH' : 'GET',
    body: update,
    signal,
  });
  const address = profile.endereco;
  const avatar = profile.fotoId
    ? await mediaUrl(academiaId, profile.fotoId, signal)
    : null;
  return {
    id: String(profile.usuarioId),
    displayName: profile.nome || user.name,
    email: user.email,
    photoURL: avatar,
    phoneNumber: profile.telefone ?? '',
    birthDate: profile.dataNascimento?.split('-').reverse().join('/') ?? '',
    addressStreet: address?.logradouro ?? '',
    addressNumber: address?.numero ?? '',
    addressComplement: address?.complemento ?? '',
    addressCity: address?.cidade ?? '',
    addressState: address?.estado ?? '',
    addressZip: address?.cep ?? '',
    district: address?.bairro,
    tenantId: String(academiaId),
    role: papeis.includes('admin')
      ? 'OWNER'
      : papeis.includes('treinador')
        ? 'TRAINER'
        : papeis.includes('recepcao')
          ? 'SUPPORT'
          : 'USER',
    preferences: profile.preferencias,
    privacy: profile.privacidade,
  };
}

export type UserProfile = Awaited<ReturnType<typeof userProfile>>;
