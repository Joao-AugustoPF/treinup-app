import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { currentPlan } from '../services/plan';
import { useTenant } from './TenantContext';

type Plan = Awaited<ReturnType<typeof currentPlan>>;
export type UserPlan = NonNullable<Plan['userPlan']>;
type PlanValue = Omit<Plan, 'academyInfo'> & {
  academyInfo: Plan['academyInfo'] | null;
  loading: boolean;
  error: string | null;
  checkPlanStatus: () => Promise<boolean>;
};
const PlanContext = createContext<PlanValue | null>(null);

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const { membership } = useTenant();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const checkPlanStatus = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const next = membership ? await currentPlan(membership) : null;
      setPlan(next);
      return next?.hasActivePlan ?? false;
    } catch {
      setError(
        'Não foi possível consultar o plano. Confira sua conexão e tente de novo.',
      );
      return false;
    } finally {
      setLoading(false);
    }
  }, [membership]);
  useEffect(() => {
    void checkPlanStatus();
  }, [checkPlanStatus]);
  return (
    <PlanContext.Provider
      value={{
        userPlan: plan?.userPlan ?? null,
        hasActivePlan: plan?.hasActivePlan ?? false,
        academyInfo: plan?.academyInfo ?? null,
        loading,
        error,
        checkPlanStatus,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) throw new Error('Use o PlanProvider para consultar o plano.');
  return context;
}
