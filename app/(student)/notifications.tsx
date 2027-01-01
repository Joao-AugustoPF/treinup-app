import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useNotifications } from '@/src/context/NotificationContext';
import {
  AppText,
  Button,
  Card,
  Header,
  Icon,
  IconButton,
  Screen,
  State,
  useColors,
} from '@/src/ui';

export default function NotificationsScreen() {
  const router = useRouter();
  const c = useColors();
  const { origem } = useLocalSearchParams<{ origem?: string }>();
  const community = origem === 'comunidade';
  const {
    interactions,
    notifications: inbox,
    unreadCount: totalUnread,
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
  const [visible, setVisible] = useState(20);
  const notifications = community
    ? (interactions ?? []).slice(0, visible)
    : inbox;
  const unreadCount = community ? interactions?.length : totalUnread;
  const failure =
    error ??
    (community && interactions === null
      ? 'Não foi possível carregar as interações.'
      : null);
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
  function confirmation(id: string) {
    return (
      <View style={{ gap: 6 }}>
        <AppText weight="semibold">
          {id === 'all' ? 'Excluir todos os avisos?' : 'Excluir este aviso?'}
        </AppText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button
            title="Cancelar"
            variant="ghost"
            disabled={busy}
            onPress={() => setConfirm(null)}
          />
          <Button
            title="Excluir"
            variant="danger"
            disabled={busy}
            onPress={() =>
              void run(() =>
                id === 'all' ? clearAllNotifications() : clearNotification(id),
              )
            }
          />
        </View>
      </View>
    );
  }
  return (
    <Screen
      refreshing={refreshing}
      onRefresh={() => void refresh()}
      style={{ gap: 10 }}
    >
      <Header
        title={community ? 'Curtidas e comentários' : 'Notificações'}
        onBack={() => router.back()}
        right={
          !community && inbox.length ? (
            <IconButton
              name="solar:trash-bin-trash-bold"
              label="Limpar avisos"
              disabled={busy || loading}
              color={c.sub}
              onPress={() => setConfirm('all')}
            />
          ) : undefined
        }
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >
        {unreadCount !== undefined && unreadCount > 0 && (
          <AppText color={c.sub}>
            {unreadCount + (unreadCount === 1 ? ' não lida' : ' não lidas')}
          </AppText>
        )}
        {!community && totalUnread > 0 && (
          <Pressable
            style={{ minHeight: 44, justifyContent: 'center' }}
            accessibilityRole="button"
            disabled={busy || loading}
            onPress={() => void run(markAllAsRead)}
          >
            <AppText weight="semibold" color={c.primary}>
              Marcar todas como lidas
            </AppText>
          </Pressable>
        )}
      </View>
      {!community && confirm === 'all' && <Card>{confirmation('all')}</Card>}
      {failure && (
        <State
          title="Falha ao atualizar avisos"
          message={failure}
          onRetry={() => void refresh()}
        />
      )}
      {loading && !notifications.length ? (
        <State title="Carregando avisos" loading />
      ) : !notifications.length && !failure ? (
        <State
          title={community ? 'Tudo em dia' : 'Nenhum aviso por aqui'}
          message={
            community
              ? 'Nenhuma interação pendente.'
              : 'Seus avisos aparecerão nesta lista.'
          }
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
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                marginRight: -8,
              }}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  item.title +
                  ', ' +
                  item.message +
                  (item.read ? ', lido' : ', não lido')
                }
                accessibilityHint={
                  item.postId ? 'Abre a publicação e os comentários' : undefined
                }
                disabled={busy || (item.read && !item.postId)}
                onPress={() =>
                  void run(async () => {
                    if (!item.read) await markAsRead(item.id);
                    if (item.postId)
                      router.push({
                        pathname: '/comments',
                        params: { post: String(item.postId) },
                      });
                  })
                }
                style={{ gap: 5, flex: 1 }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  }}
                >
                  <Icon
                    name={
                      item.postId
                        ? 'solar:chat-round-dots-bold-duotone'
                        : 'solar:bell-bold'
                    }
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
                {item.postId && (
                  <AppText weight="semibold" size={14} color={c.primary}>
                    Ver publicação →
                  </AppText>
                )}
                <AppText size={12} color={c.sub}>
                  {item.createdAt.toLocaleString('pt-BR', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </AppText>
              </Pressable>
              <IconButton
                name="mingcute:close-line"
                label={'Excluir aviso ' + item.title}
                color={c.sub}
                onPress={() => setConfirm(item.id)}
                disabled={busy}
              />
            </View>
            {confirm === item.id && (
              <View style={{ marginTop: 12 }}>{confirmation(item.id)}</View>
            )}
          </Card>
        ))
      )}
      {community && interactions && interactions.length > visible && (
        <Button
          title="Mostrar mais"
          variant="secondary"
          onPress={() => setVisible((limit) => limit + 20)}
        />
      )}
      {!community && pageCount > 1 && (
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
