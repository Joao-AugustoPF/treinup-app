import type { components } from '@/types/treinopp-api';

export type Api = components['schemas'];
export type Account = Api['Conta'];
export type Membership = Api['Vinculo'];
export type User = {
  id: string;
  name: string;
  email: string;
  vinculos: Membership[];
};
export type Page<T> = { items: T[]; total: number };

export function asUser(account: Account): User {
  return {
    id: String(account.id),
    name: account.nome || account.email || 'Minha conta',
    email: account.email ?? '',
    vinculos: account.vinculos
      .filter(
        (v) => v.papeis.includes('aluno') && v.alunoId != null && v.alunoId > 0,
      )
      .map(({ academiaId, alunoId, nome, tipo }) => ({
        academiaId,
        alunoId,
        nome,
        tipo,
        papeis: ['aluno'],
      })),
  };
}
