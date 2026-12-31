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
import { secureStore } from '../utils/secureStore';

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
  const [loading, setLoading] = useState(!!membership);
  const [error, setError] = useState<string | null>(null);
  // A API antiga devolve darkMode=true inclusive para quem nunca escolheu o tema.
  // A primeira abertura do novo app usa a identidade clara, sem gravar no servidor.
  const appearanceKey =
    'treinopp.aparencia.' + user?.id + '.' + membership?.academiaId;
  const [themeChosen, setThemeChosen] = useState(false);
  const version = useRef(0);
  const refreshProfile = useCallback(
    (signal?: AbortSignal) => {
      const current = ++version.current;
      if (!membership || !user) return Promise.resolve();
      return Promise.all([
        userProfile(user, membership, undefined, signal),
        secureStore.get(appearanceKey),
      ])
        .then(
          ([next, choice]) => {
            if (!signal?.aborted && version.current === current) {
              setThemeChosen(choice === '1');
              setProfile(next);
              setError(null);
            }
          },
          () => {
            if (!signal?.aborted && version.current === current)
              setError('Não foi possível consultar o perfil.');
          },
        )
        .finally(() => {
          if (version.current === current) setLoading(false);
        });
    },
    [membership, user, appearanceKey],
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
      if (changes.preferencias?.darkMode !== undefined) {
        await secureStore.set(appearanceKey, '1');
      }
      if (current === version.current) {
        if (changes.preferencias?.darkMode !== undefined) setThemeChosen(true);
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
        profile:
          profile && !themeChosen
            ? {
                ...profile,
                preferences: { ...profile.preferences, darkMode: false },
              }
            : profile,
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
