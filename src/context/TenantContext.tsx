import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { secureStore } from '../utils/secureStore';
import { request } from '../api/client';
import type { Membership } from '../api/types';
import { useAuth } from './AuthContext';

type TenantState = {
  activeTenantId: string | null;
  membership: Membership | null;
  isLoading: boolean;
  select: (id: string) => Promise<void>;
  clearSelection: () => void;
  inviteRequested: boolean;
  requestInvite: (value: boolean) => void;
  acceptInvite: (token: string) => Promise<void>;
};
const TenantContext = createContext<TenantState | null>(null);
const tenantKey = (userId: string) => 'treinopp.academia.' + userId;

export function TenantProvider({ children }: { children: ReactNode }) {
  const { user, refresh, isLoading: authLoading } = useAuth();
  const [selection, setSelection] = useState<{
    account: string;
    id: string | null;
  }>();
  const [inviteRequested, requestInvite] = useState(false);
  const current = selection?.account === user?.id ? selection : undefined;
  const membership =
    user?.vinculos.find((v) => String(v.academiaId) === current?.id) ?? null;

  useEffect(() => {
    if (!user) return;
    if (current && (!current.id || membership)) return;
    let active = true;
    secureStore
      .get(tenantKey(user.id))
      .then((id) => {
        if (!active) return;
        const saved = user.vinculos.find((v) => String(v.academiaId) === id);
        const initial =
          saved ?? (user.vinculos.length === 1 ? user.vinculos[0] : null);
        setSelection({
          account: user.id,
          id: initial ? String(initial.academiaId) : null,
        });
      })
      .catch(() => {
        if (active) setSelection({ account: user.id, id: null });
      });
    return () => {
      active = false;
    };
  }, [user, current, membership]);

  async function select(id: string) {
    if (!user?.vinculos.some((v) => String(v.academiaId) === id))
      throw new Error('Escolha um vínculo de aluno ativo.');
    await secureStore.set(tenantKey(user.id), id);
    requestInvite(false);
    setSelection({ account: user.id, id });
  }
  function clearSelection() {
    if (user) setSelection({ account: user.id, id: null });
  }
  async function acceptInvite(code: string) {
    if (!user) throw new Error('Entre antes de usar o convite.');
    const token = code.trim();
    if (!/^[A-Za-z0-9_-]{43}$/.test(token))
      throw new Error(
        'Confira o código fornecido pela academia ou pelo personal.',
      );
    await request('/convites/aceitar', { method: 'POST', body: { token } });
    const next = await refresh();
    if (!next || next.id !== user.id)
      throw new Error('Convite aceito. Atualize sua conta para continuar.');
    const added = next.vinculos.find(
      (v) =>
        !user.vinculos.some(
          (old) => old.academiaId === v.academiaId && old.alunoId === v.alunoId,
        ),
    );
    if (!added)
      throw new Error('Convite aceito. Selecione seu espaço para continuar.');
    const id = String(added.academiaId);
    await secureStore.set(tenantKey(next.id), id);
    requestInvite(false);
    setSelection({ account: next.id, id });
  }
  return (
    <TenantContext.Provider
      value={{
        activeTenantId: membership ? String(membership.academiaId) : null,
        membership,
        isLoading: authLoading || !!(user && !current),
        select,
        clearSelection,
        inviteRequested,
        requestInvite,
        acceptInvite,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const value = useContext(TenantContext);
  if (!value)
    throw new Error('Use o TenantProvider para selecionar um espaço.');
  return value;
}
