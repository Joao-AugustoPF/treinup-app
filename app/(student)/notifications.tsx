import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useNotifications } from '@/src/context/NotificationContext';
import {
  AppText,
  Button,
  Card,
  Header,
  Icon,
  Screen,
  State,
  useColors,
} from '@/src/ui';

export default function NotificationsScreen() {
  const router = useRouter();
  const c = useColors();
  const {
    notifications,
    unreadCount,
    loading,
    error,
    page,
    pageCount,
    changePage,
    markAsRead,
    markAllAsRead,
    clearNotification,
    clearAllNotifications,
    refreshNotifications,
  } = useNotifications();
  const [confirm, setConfirm] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [busy, setBusy] = useState(false);
  async function refresh() {
    setRefreshing(true);
    try {
      await refreshNotifications();
    } finally {
      setRefreshing(false);
    }
  }
  async function run(action: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    try {
      await action();
      setConfirm(null);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Screen refreshing={refreshing} onRefresh={() => void refresh()}>
      <Header title="Notificações" onBack={() => router.back()} />
      <AppText color={c.sub}>
        {unreadCount ? unreadCount + ' não lidas' : 'Tudo em dia'}
      </AppText>
      {!!notifications.length && (
        <View style={{ gap: 8 }}>
          <Button
            title="Marcar todas como lidas"
            variant="secondary"
            disabled={busy || loading || !unreadCount}
            onPress={() => void run(markAllAsRead)}
          />
          <Button
            title="Limpar avisos"
            variant="ghost"
            disabled={busy || loading}
            onPress={() => setConfirm('all')}
          />
        </View>
      )}
      {confirm && (
        <Card>
          <AppText weight="semibold">
            {confirm === 'all'
              ? 'Excluir todos os avisos?'
              : 'Excluir este aviso?'}
          </AppText>
          <Button
            title="Excluir"
            variant="danger"
            disabled={busy}
            onPress={() =>
              void run(() =>
                confirm === 'all'
                  ? clearAllNotifications()
                  : clearNotification(confirm),
              )
            }
          />
          <Button
            title="Cancelar"
            variant="ghost"
            onPress={() => setConfirm(null)}
          />
        </Card>
      )}
      {error && (
        <State
          title="Falha ao atualizar avisos"
          message={error}
          onRetry={() => void refresh()}
        />
      )}
      {loading && !notifications.length ? (
        <State title="Carregando avisos" loading />
      ) : !notifications.length && !error ? (
        <State
          title="Nenhum aviso por aqui"
          message="Seus avisos aparecerão nesta lista."
          icon="solar:bell-bold"
        />
      ) : (
        notifications.map((item) => (
          <Card
            key={item.id}
            style={{
              borderLeftWidth: item.read ? 1 : 4,
              borderLeftColor: item.read ? c.line : c.primary,
            }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                item.title + (item.read ? ', lido' : ', não lido')
              }
              disabled={busy || item.read}
              onPress={() => void run(() => markAsRead(item.id))}
              style={{ gap: 5 }}
            >
              <View
                style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}
              >
                <Icon
                  name="solar:bell-bold"
                  color={
                    item.type === 'error'
                      ? c.danger
                      : item.type === 'warning'
                        ? c.warning
                        : c.primary
                  }
                />
                <AppText weight="semibold" size={16} style={{ flex: 1 }}>
                  {item.title}
                </AppText>
              </View>
              <AppText color={c.sub}>{item.message}</AppText>
              <AppText size={12} color={c.sub}>
                {item.createdAt.toLocaleString('pt-BR')}
              </AppText>
            </Pressable>
            <Button
              title="Excluir aviso"
              variant="ghost"
              onPress={() => setConfirm(item.id)}
              disabled={busy}
            />
          </Card>
        ))
      )}
      {pageCount > 1 && (
        <View style={{ gap: 8 }}>
          <AppText color={c.sub}>
            Página {page + 1} de {pageCount}
          </AppText>
          <Button
            title="Mais recentes"
            variant="secondary"
            disabled={loading || page === 0}
            onPress={() => void changePage(page - 1)}
          />
          <Button
            title="Mais antigos"
            variant="secondary"
            disabled={loading || page + 1 >= pageCount}
            onPress={() => void changePage(page + 1)}
          />
        </View>
      )}
    </Screen>
  );
}
