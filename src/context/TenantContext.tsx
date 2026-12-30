import { createContext, useContext, useEffect, useState } from 'react';
import { secureStore } from '../utils/secureStore';
import { request } from '../api/client';
import type { Membership } from '../api/types';
import { useAuth } from './AuthContext';

interface TenantContextType {
  activeTenantId: string | null;
  membership: Membership | null;
  isLoading: boolean;
  select: (id: string) => Promise<void>;
  acceptInvite: (token: string) => Promise<void>;
}
const TenantContext = createContext<TenantContextType | null>(null);
const tenantKey = (userId: string) => 'treinopp.academia.' + userId;

export function TenantProvider({ children }: { children: React.ReactNode }) {
  const { user, refresh, isLoading: authLoading } = useAuth();
  const [selected, setSelected] = useState<{
    account: string;
    id: string | null;
  }>();
  const current = selected?.account === user?.id ? selected : undefined;
  const membership =
    user?.vinculos.find((v) => String(v.academiaId) === current?.id) ?? null;
  const activeTenantId = membership ? String(membership.academiaId) : null;

  useEffect(() => {
    if (!user) {
      setSelected(undefined);
      return;
    }
    if (current && (!current.id || membership)) return;
    let alive = true;
    secureStore
      .get(tenantKey(user.id))
      .then((id) => {
        if (!alive) return;
        const saved = user.vinculos.find((v) => String(v.academiaId) === id);
        const initial =
          saved ?? (user.vinculos.length === 1 ? user.vinculos[0] : null);
        setSelected((previous) =>
          previous?.account === user.id &&
          user.vinculos.some((v) => String(v.academiaId) === previous.id)
            ? previous
            : {
                account: user.id,
                id: initial ? String(initial.academiaId) : null,
              },
        );
      })
      .catch(() => {
        if (alive) setSelected({ account: user.id, id: null });
      });
    return () => {
      alive = false;
    };
  }, [user, current, membership]);

  async function select(id: string) {
    if (!user?.vinculos.some((v) => String(v.academiaId) === id))
      throw new Error('Vínculo inválido.');
    await secureStore.set(tenantKey(user.id), id);
    setSelected({ account: user.id, id });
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
    if (!next)
      throw new Error('Convite aceito. Atualize sua conta para continuar.');
    const included = next.vinculos.find(
      (v) =>
        v.alunoId &&
        !user.vinculos.some(
          (old) => old.academiaId === v.academiaId && old.alunoId === v.alunoId,
        ),
    );
    if (included) {
      const id = String(included.academiaId);
      await secureStore.set(tenantKey(next.id), id);
      setSelected({ account: next.id, id });
    }
  }

  const isLoading = authLoading || Boolean(user && !current);
  return (
    <TenantContext.Provider
      value={{ activeTenantId, membership, select, acceptInvite, isLoading }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (!context)
    throw new Error('Use o TenantProvider para selecionar uma academia.');
  return context;
}
