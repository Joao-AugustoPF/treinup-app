import { createContext, useContext, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { useTenant } from './TenantContext';

type Gym = {
  id: string;
  tenantId: string;
  name: string;
  isDefault: boolean;
  studentId?: number;
  trainerId?: number;
};
type GymContextType = {
  allGyms: Gym[];
  currentGym: Gym | null;
  loading: boolean;
  setDefaultGym: (gymId: string) => Promise<void>;
};

const GymContext = createContext<GymContextType | null>(null);

export function GymProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const { activeTenantId, select, isLoading } = useTenant();
  const allGyms = useMemo(
    () =>
      (user?.vinculos ?? []).map((v) => ({
        id: String(v.academiaId),
        tenantId: String(v.academiaId),
        name: v.nome,
        studentId: v.alunoId,
        trainerId: v.treinadorId,
        isDefault: String(v.academiaId) === activeTenantId,
      })),
    [user, activeTenantId],
  );
  const currentGym = allGyms.find((g) => g.isDefault) ?? null;
  return (
    <GymContext.Provider
      value={{ currentGym, allGyms, setDefaultGym: select, loading: isLoading }}
    >
      {children}
    </GymContext.Provider>
  );
}

export function useGym() {
  const context = useContext(GymContext);
  if (!context)
    throw new Error('Use o GymProvider para consultar uma academia.');
  return context;
}
