import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  userProfile,
  type ProfilePatch,
  type UserProfile,
} from '../services/profile';
import { useAuth } from './AuthContext';
import { useTenant } from './TenantContext';

type State = {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  refreshProfile: () => Promise<void>;
  updateProfile: (changes: ProfilePatch) => Promise<void>;
};

const ProfileContext = createContext<State | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const { membership } = useTenant();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const version = useRef(0);
  const refreshProfile = useCallback(
    async (signal?: AbortSignal) => {
      const current = ++version.current;
      if (!membership || !user) {
        setProfile(null);
        setLoading(false);
        return;
      }
      setError(null);
      try {
        const next = await userProfile(user, membership, undefined, signal);
        if (!signal?.aborted && version.current === current) setProfile(next);
      } catch {
        if (!signal?.aborted && version.current === current)
          setError('Não foi possível consultar o perfil.');
      } finally {
        if (version.current === current) setLoading(false);
      }
    },
    [membership, user],
  );
  useEffect(() => {
    const controller = new AbortController();
    void refreshProfile(controller.signal);
    return () => {
      controller.abort();
    };
  }, [refreshProfile]);
  async function updateProfile(changes: ProfilePatch) {
    if (!user || !membership) throw new Error('Selecione uma academia.');
    const current = ++version.current;
    try {
      const next = await userProfile(user, membership, changes);
      if (current === version.current) {
        setProfile(next);
        setError(null);
      }
    } finally {
      if (current === version.current) setLoading(false);
    }
  }
  return (
    <ProfileContext.Provider
      value={{
        profile,
        loading,
        error,
        refreshProfile: () => refreshProfile(),
        updateProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error('O perfil precisa de um ProfileProvider.');
  return context;
}
