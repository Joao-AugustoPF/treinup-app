import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AppState, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as Expo from 'expo-notifications';
import { inbox, registerDevice, updateInbox } from '../services/notification';
import { pushNotificationService as push } from '../services/pushNotification';
import { deviceBindings } from '../services/deviceBinding';
import { useTenant } from './TenantContext';
import { useProfile } from './ProfileContext';
import { beforeLogout } from '../api/session';

type InboxPage = Awaited<ReturnType<typeof inbox>>;
export type Notification = InboxPage['notifications'][number];
type InboxState = InboxPage & {
  loading: boolean;
  changePage: (page: number) => Promise<void>;
  error: string | null;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  clearNotification: (id: string) => Promise<void>;
  clearAllNotifications: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
};
const devices = deviceBindings(registerDevice);
const Context = createContext<InboxState | null>(null);

export function NotificationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { activeTenantId: gym } = useTenant();
  const { profile } = useProfile();
  const enabled = profile?.preferences.notifications;
  const [data, setData] = useState<InboxPage>({
    page: 0,
    pageCount: 0,
    unreadCount: 0,
    notifications: [],
  });
  const current = useRef(0);
  const mounted = useRef(false);
  const [loading, setLoading] = useState(Boolean(gym));
  const [error, setError] = useState<string | null>(null);
  const active = useRef<AbortController | null>(null);
  const router = useRouter();
  const changePage = useCallback(
    async (page: number) => {
      if (!gym || !mounted.current) return;
      if (page !== current.current) setLoading(true);
      active.current?.abort();
      const controller = new AbortController();
      active.current = controller;
      try {
        const next = await inbox(gym, page, controller.signal);
        if (!controller.signal.aborted) {
          current.current = next.page;
          setData(next);
          setError(null);
        }
      } catch {
        if (!controller.signal.aborted)
          setError('Não foi possível carregar os avisos.');
      } finally {
        if (active.current === controller) active.current = null;
        if (!controller.signal.aborted) setLoading(false);
      }
    },
    [gym],
  );
  const refreshNotifications = useCallback(
    () => changePage(current.current),
    [changePage],
  );
  useEffect(() => {
    if (!gym) return;
    mounted.current = true;
    void refreshNotifications();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') void refreshNotifications();
    });
    const timer = setInterval(() => {
      if (AppState.currentState === 'active' && !active.current)
        void refreshNotifications();
    }, 60000);
    const received =
      Platform.OS !== 'web'
        ? Expo.addNotificationReceivedListener(
            () => void refreshNotifications(),
          )
        : null;
    const opened =
      Platform.OS !== 'web'
        ? Expo.addNotificationResponseReceivedListener(() => {
            void changePage(0);
            router.push('/notifications');
          })
        : null;
    return () => {
      mounted.current = false;
      active.current?.abort();
      sub.remove();
      clearInterval(timer);
      received?.remove();
      opened?.remove();
    };
  }, [gym, refreshNotifications, router, changePage]);

  useEffect(() => {
    if (!gym || !enabled || Platform.OS === 'web') return;
    const binding = devices.open(gym);
    const unsubscribe = beforeLogout(binding.close);
    let mounted = true;
    const sync = async () => {
      try {
        await binding.register(() => push.registerForPushNotifications());
      } catch {
        if (mounted) setError('O dispositivo não foi registrado para avisos.');
      }
    };
    void sync();
    const resume = AppState.addEventListener('change', (state) => {
      if (state === 'active') void sync();
    });
    return () => {
      mounted = false;
      unsubscribe();
      resume.remove();
      void binding
        .close()
        .catch(() => setError('Não foi possível remover este dispositivo.'));
    };
  }, [enabled, gym]);

  async function change(method: 'PUT' | 'DELETE', id?: string) {
    if (!gym) return;
    try {
      await updateInbox(gym, method, id);
      await refreshNotifications();
    } catch {
      setError('Não foi possível atualizar os avisos.');
    }
  }
  return (
    <Context.Provider
      value={{
        ...data,
        changePage,
        loading,
        error,
        markAsRead: (id) => change('PUT', id),
        markAllAsRead: () => change('PUT'),
        clearNotification: (id) => change('DELETE', id),
        clearAllNotifications: () => change('DELETE'),
        refreshNotifications,
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function useNotifications() {
  const data = useContext(Context);
  if (!data)
    throw new Error('Use o NotificationsProvider para consultar os avisos.');
  return data;
}
