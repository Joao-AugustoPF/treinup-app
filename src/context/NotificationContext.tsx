import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AppState, Platform } from 'react-native';
import { useRootNavigationState, useRouter } from 'expo-router';
import * as Expo from 'expo-notifications';
import { inbox, registerDevice, updateInbox } from '../services/notification';
import { pushNotificationService } from '../services/pushNotification';
import { deviceBindings } from '../services/deviceBinding';
import { listenForInbox } from '../services/inboxTap';
import { useTenant } from './TenantContext';
import { useProfile } from './ProfileContext';
import { beforeLogout } from '../api/session';

type InboxPage = Awaited<ReturnType<typeof inbox>>;
export type Notification = InboxPage['notifications'][number];
type InboxState = InboxPage & {
  loading: boolean;
  error: string | null;
  pushError: string | null;
  changePage: (page: number) => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  clearNotification: (id: string) => Promise<void>;
  clearAllNotifications: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
};
let badgeUpdate = Promise.resolve();
function syncBadge(count: number) {
  if (Platform.OS === 'web') return;
  badgeUpdate = badgeUpdate
    .then(async () => {
      await Expo.setBadgeCountAsync(count);
    })
    .catch(() =>
      console.warn('Não foi possível atualizar o indicador do aplicativo.'),
    );
}

const devices = deviceBindings(registerDevice);
const Context = createContext<InboxState | null>(null);
const empty: InboxPage = {
  page: 0,
  pageCount: 0,
  unreadCount: 0,
  interactions: [],
  notifications: [],
};

export function NotificationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { activeTenantId } = useTenant();
  return (
    <InboxProvider key={activeTenantId ?? 'none'} gym={activeTenantId}>
      {children}
    </InboxProvider>
  );
}

function InboxProvider({
  gym,
  children,
}: {
  gym: string | null;
  children: React.ReactNode;
}) {
  const { profile } = useProfile();
  const enabled =
    profile?.tenantId === gym && profile?.preferences.notifications;
  const [data, setData] = useState<InboxPage>(empty);
  const [loading, setLoading] = useState(Boolean(gym));
  const [error, setError] = useState<string | null>(null);
  const [pushError, setPushError] = useState<string | null>(null);
  const current = useRef(0);
  const active = useRef<AbortController | null>(null);
  const mounted = useRef(false);
  const router = useRouter();
  const navigationKey = useRootNavigationState()?.key;
  const { inviteRequested } = useTenant();

  useEffect(() => {
    syncBadge(
      gym && enabled && profile?.preferences.showNotificationIcon !== false
        ? data.unreadCount
        : 0,
    );
  }, [data, enabled, gym, profile?.preferences.showNotificationIcon]);

  const changePage = useCallback(
    async (page: number) => {
      if (!gym || !mounted.current) return;
      active.current?.abort();
      const controller = new AbortController();
      active.current = controller;
      setLoading(true);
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
    return () => {
      mounted.current = false;
      active.current?.abort();
      sub.remove();
      clearInterval(timer);
      received?.remove();
    };
  }, [gym, refreshNotifications]);
  useEffect(() => {
    if (Platform.OS === 'web' || !navigationKey || !gym || inviteRequested)
      return;
    return listenForInbox(Expo, () => {
      void changePage(0);
      router.navigate('/notifications');
    });
  }, [changePage, gym, inviteRequested, navigationKey, router]);
  useEffect(() => {
    if (!gym || !enabled || Platform.OS === 'web') return;
    const binding = devices.open(gym);
    const unsubscribe = beforeLogout(binding.close);
    let mounted = true;
    const sync = async () => {
      try {
        await binding.register(async () => {
          const token =
            await pushNotificationService.registerForPushNotifications();
          if (mounted)
            setPushError(
              token
                ? null
                : 'Notificações indisponíveis neste aparelho. Confira as permissões.',
            );
          return token;
        });
      } catch {
        if (mounted)
          setPushError(
            'Não foi possível registrar este aparelho para notificações.',
          );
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
      void binding.close().catch(() => {
        console.warn(
          'Não foi possível remover o registro de notificações deste aparelho.',
        );
      });
    };
  }, [enabled, gym]);

  async function change(method: 'PUT' | 'DELETE', id?: string) {
    if (!gym || !mounted.current) return;
    try {
      await updateInbox(gym, method, id);
      if (mounted.current) await refreshNotifications();
    } catch {
      if (mounted.current) setError('Não foi possível atualizar os avisos.');
    }
  }
  return (
    <Context.Provider
      value={{
        ...data,
        loading,
        error,
        pushError,
        changePage,
        refreshNotifications,
        markAsRead: (id) => change('PUT', id),
        markAllAsRead: () => change('PUT'),
        clearNotification: (id) => change('DELETE', id),
        clearAllNotifications: () => change('DELETE'),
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
