import { AppState } from 'react-native';
import {
  useCallback,
  useEffect,
  useState,
  createContext,
  useContext,
  useRef,
} from 'react';
import {
  accessToken,
  signIn,
  signOut,
  onSessionEnd,
  type LoginMode,
} from '../api/session';
import type { StudentCredentials } from '../api/studentLogin';
import { request } from '../api/client';
import { asUser, type Account, type User } from '../api/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (
    mode: LoginMode,
    credentials?: StudentCredentials,
  ) => Promise<boolean>;
  refresh: () => Promise<User | null>;
  logout: () => Promise<void>;
}
const AuthContext = createContext<AuthContextType | null>(null);

async function currentAccount() {
  return (await accessToken()) ? asUser(await request<Account>('/me')) : null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const version = useRef(0);

  const refresh = useCallback(() => {
    const id = ++version.current;
    return currentAccount()
      .then(
        (next) => {
          if (id !== version.current) return null;
          setError(null);
          setUser(next);
          return next;
        },
        () => {
          if (id === version.current)
            setError(
              'Não foi possível consultar sua conta. Verifique sua conexão.',
            );
          return null;
        },
      )
      .finally(() => {
        if (id === version.current) setLoading(false);
      });
  }, []);

  useEffect(() => {
    const detach = onSessionEnd(() => {
      version.current++;
      setUser(null);
      setError(null);
      setLoading(false);
    });
    void refresh();
    return detach;
  }, [refresh]);

  useEffect(() => {
    // Não disputar o retorno do cadastro web nem renovar ao abrir a central de controle.
    if (!user && !error) return;
    let background = AppState.currentState === 'background';
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') background = true;
      if (state === 'active' && background) {
        background = false;
        void refresh();
      }
    });
    return () => subscription.remove();
  }, [user, error, refresh]);

  const login = async (mode: LoginMode, credentials?: StudentCredentials) => {
    if (!(await signIn(mode, credentials))) return false;
    return Boolean(await refresh());
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, error, login, logout: signOut, refresh }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('Use o AuthProvider para acessar a conta.');
  return context;
}
