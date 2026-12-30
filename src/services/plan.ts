import { academyPath, pages, request } from '../api/client';
import type { Api, Membership } from '../api/types';

export type Academy = {
  id: string;
  name: string;
  phone?: string;
  timezone: string;
  tenantId: string;
};

export async function currentPlan(membership: Membership) {
  const id = String(membership.academiaId);
  const path = academyPath(id);
  const [academy, history] = await Promise.all([
    request<Api['Academia']>(path),
    membership.alunoId
      ? pages<Api['Assinatura']>(
          path + '/alunos/' + membership.alunoId + '/assinaturas',
        )
      : [],
  ]);
  const selected = history.find((plan) => plan.ativa);
  const info: Academy = {
    id,
    tenantId: id,
    name: academy.nome,
    timezone: academy.fuso,
    phone: academy.telefone,
  };
  return {
    academyInfo: info,
    hasActivePlan:
      Boolean(selected) || membership.papeis.some((role) => role !== 'aluno'),
    userPlan: selected
      ? {
          id: String(selected.id),
          name: selected.nome,
          price: selected.valorCentavos / 100,
          color: '#C71585',
          features: selected.condicoes ? [selected.condicoes] : [],
          expiresAt: new Date(selected.fim + 'T12:00:00'),
        }
      : null,
  };
}
