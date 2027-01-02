import { useCallback, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { useFocusEffect, useRouter, useScrollToTop } from 'expo-router';

import { useNotifications } from '@/src/context/NotificationContext';
import { useProfile } from '@/src/context/ProfileContext';
import { useStudent } from '@/src/context/StudentContext';
import { useAuth } from '@/src/context/AuthContext';
import {
  blockAuthor,
  blockedAuthors,
  communityPosts,
  featuredTrainers,
  follow,
  likePost,
  removePost,
  reportPost,
  type Post,
  type Trainer,
} from '@/src/services/community';
import {
  AppText,
  Button,
  Header,
  Icon,
  IconButton,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { Avatar } from '@/src/components/Avatar';
import { FeedPost } from './FeedPost';
import { useResource } from '../agenda/useResource';

function Privacy({ close }: { close: () => void }) {
  const { academy } = useStudent();
  const resource = useResource(
    useCallback(
      (signal: AbortSignal) => blockedAuthors(academy, signal),
      [academy],
    ),
  );
  const c = useColors();
  async function unblock(id: number) {
    try {
      await blockAuthor(academy, id, false);
      await resource.refresh();
    } catch {
      Alert.alert('Não foi possível desbloquear.');
    }
  }
  return (
    <Screen>
      <Header title="Comunidade" onBack={close} />
      <AppText weight="bold" size={18}>
        Perfis bloqueados
      </AppText>
      {resource.loading ? (
        <State title="Buscando perfis" loading />
      ) : resource.error ? (
        <State title={resource.error} onRetry={() => void resource.refresh()} />
      ) : !resource.data?.length ? (
        <AppText color={c.sub}>Você ainda não bloqueou ninguém.</AppText>
      ) : (
        resource.data.map((author) => (
          <View
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
            key={author.usuarioId}
          >
            <AppText weight="semibold" style={{ flex: 1 }}>
              {author.nome}
            </AppText>
            <Button
              title="Desbloquear"
              variant="secondary"
              onPress={() => void unblock(author.usuarioId)}
            />
          </View>
        ))
      )}
      <Button
        title="Falar com o suporte"
        variant="ghost"
        onPress={() =>
          void Linking.openURL('https://painel.treinopp.com/suporte/').catch(
            () => Alert.alert('Não foi possível abrir o suporte.'),
          )
        }
      />
    </Screen>
  );
}

function Trainers({
  trainers,
}: {
  trainers: ReturnType<typeof useResource<Trainer[]>>;
}) {
  const { academy } = useStudent();
  const c = useColors();
  const [busy, setBusy] = useState(false);
  async function toggle(trainer: Trainer) {
    setBusy(true);
    try {
      await follow(academy, trainer);
      await trainers.refresh();
    } catch {
      Alert.alert('Não foi possível atualizar o treinador.');
    } finally {
      setBusy(false);
    }
  }
  if (trainers.error)
    return (
      <Button
        variant="ghost"
        title="Recarregar treinadores"
        onPress={() => void trainers.refresh()}
      />
    );
  if (!trainers.data?.length) return null;
  return (
    <View
      style={{
        borderBottomColor: c.line,
        borderBottomWidth: 1,
        paddingBottom: 14,
        gap: 10,
      }}
    >
      <AppText
        weight="semibold"
        style={{ marginLeft: 18 }}
        color={c.sub}
        size={13}
      >
        Treinadores
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 13, gap: 6 }}
      >
        {trainers.data.map((trainer) => (
          <Pressable
            key={trainer.id}
            accessibilityRole="button"
            accessibilityLabel={
              trainer.nome +
              (trainer.seguindo ? ', deixar de seguir' : ', seguir')
            }
            disabled={busy}
            style={{ width: 83, alignItems: 'center', gap: 4 }}
            onPress={() =>
              Alert.alert(trainer.nome, undefined, [
                { text: 'Cancelar', style: 'cancel' },
                {
                  text: trainer.seguindo ? 'Deixar de seguir' : 'Seguir',
                  onPress: () => void toggle(trainer),
                },
              ])
            }
          >
            <View
              style={{
                padding: 3,
                borderRadius: 36,
                borderWidth: 2,
                borderColor: trainer.seguindo ? c.primary : c.line,
              }}
            >
              <Avatar photo={trainer.fotoId} name={trainer.nome} size={52} />
              <View
                style={{
                  position: 'absolute',
                  right: -3,
                  bottom: 0,
                  padding: 2,
                  backgroundColor: trainer.seguindo ? c.success : c.primary,
                  borderRadius: 14,
                  borderWidth: 2,
                  borderColor: c.bg,
                }}
              >
                <Icon
                  name={
                    trainer.seguindo
                      ? 'eva:checkmark-fill'
                      : 'mingcute:add-line'
                  }
                  color={c.bg}
                  size={13}
                />
              </View>
            </View>
            <AppText numberOfLines={1} size={12} weight="medium">
              {trainer.nome.split(' ')[0]}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function ActivityLink() {
  const { interactions, refreshNotifications, loading } = useNotifications();
  const { profile } = useProfile();
  const c = useColors();
  const router = useRouter();
  if (
    profile?.preferences.showNotificationIcon === false ||
    interactions?.length === 0
  )
    return null;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!interactions && loading}
      onPress={() =>
        interactions
          ? router.push({
              pathname: '/notifications',
              params: { origem: 'comunidade' },
            })
          : void refreshNotifications()
      }
      style={({ pressed }) => ({
        marginHorizontal: 18,
        marginBottom: 14,
        minHeight: 46,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderRadius: 12,
        backgroundColor: c.muted,
        opacity: pressed ? 0.65 : 1,
      })}
    >
      <Icon name="solar:chat-round-dots-bold-duotone" color={c.primary} />
      <AppText weight="semibold" style={{ flex: 1 }}>
        {interactions ? 'Curtidas e comentários' : 'Recarregar interações'}
      </AppText>
      {interactions && (
        <AppText color={c.primary} weight="bold">
          {interactions.length}
        </AppText>
      )}
      <Icon name="solar:alt-arrow-right-linear" size={16} color={c.sub} />
    </Pressable>
  );
}

export function Community() {
  const { academy, timezone } = useStudent();
  const { refreshNotifications } = useNotifications();
  const { user } = useAuth();
  const c = useColors();
  const router = useRouter();
  const trainers = useResource(
    useCallback(
      (signal: AbortSignal) => featuredTrainers(academy, signal),
      [academy],
    ),
  );
  const [privacy, setPrivacy] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [pageRequested, setPageRequested] = useState(0);
  const [next, setNext] = useState<number>();
  const operation = useRef<AbortController | null>(null);
  const list = useRef<FlatList<Post>>(null);
  useScrollToTop(list);
  const firstPost = useRef<number | undefined>(undefined);

  const load = useCallback(
    async (page = 0) => {
      operation.current?.abort();
      const task = new AbortController();
      operation.current = task;
      setLoading(true);
      setPageRequested(page);
      setError(false);
      try {
        const result = await communityPosts(academy, page, task.signal);
        if (task.signal.aborted) return;
        setNext(
          (page + 1) * 20 < result.total && result.items.length
            ? page + 1
            : undefined,
        );
        setPosts((old) =>
          page === 0
            ? result.items
            : [
                ...old,
                ...result.items.filter(
                  (item) => !old.some((p) => p.id === item.id),
                ),
              ],
        );
        if (page === 0 && firstPost.current !== result.items[0]?.id) {
          firstPost.current = result.items[0]?.id;
          list.current?.scrollToOffset({ offset: 0, animated: false });
        }
      } catch {
        if (!task.signal.aborted) setError(true);
      } finally {
        if (!task.signal.aborted) setLoading(false);
      }
    },
    [academy],
  );

  useFocusEffect(
    useCallback(() => {
      void load();
      return () => operation.current?.abort();
    }, [load]),
  );

  function refreshFeed() {
    void refreshNotifications();
    void trainers.refresh();
    void load();
  }

  async function like(post: Post) {
    try {
      const result = await likePost(academy, post);
      setPosts((prev) =>
        prev.map((p) => (p.id === post.id ? { ...p, ...result } : p)),
      );
    } catch {
      Alert.alert('Não foi possível atualizar a curtida.');
    }
  }
  async function act(action: () => Promise<void>, message?: string) {
    try {
      await action();
      setPosts([]);
      refreshFeed();
      if (message) Alert.alert(message);
    } catch {
      Alert.alert('Não foi possível concluir. Tente novamente.');
    }
  }
  function options(post: Post, own: boolean) {
    const cancel = { text: 'Cancelar', style: 'cancel' as const };
    if (own) {
      Alert.alert(
        'Excluir publicação?',
        'A publicação, os comentários e as curtidas serão removidos.',
        [
          cancel,
          {
            text: 'Excluir',
            style: 'destructive',
            onPress: () => void act(() => removePost(academy, post.id)),
          },
        ],
      );
      return;
    }
    Alert.alert(
      post.autor.nome,
      'Denúncias vão para a administração da academia.',
      [
        {
          text: 'Denunciar e ocultar',
          onPress: () =>
            void act(() => reportPost(academy, post.id), 'Denúncia enviada'),
        },
        {
          text: 'Bloquear perfil',
          style: 'destructive',
          onPress: () =>
            Alert.alert(
              'Bloquear ' + post.autor.nome + '?',
              'Você deixará de ver as publicações deste perfil.',
              [
                cancel,
                {
                  text: 'Bloquear',
                  style: 'destructive',
                  onPress: () =>
                    void act(() =>
                      blockAuthor(academy, post.autor.usuarioId, true),
                    ),
                },
              ],
            ),
        },
        cancel,
      ],
    );
  }
  const compose = () => router.push('/share');
  const close = () => {
    setPrivacy(false);
    refreshFeed();
  };
  return (
    <Screen
      scroll={false}
      style={{ paddingHorizontal: 0, paddingBottom: 0, gap: 6 }}
    >
      <View style={{ paddingLeft: 18, paddingRight: 10 }}>
        <Header
          title="Comunidade"
          right={
            <View style={{ flexDirection: 'row' }}>
              <IconButton
                name="solar:shield-user-bold-duotone"
                label="Perfis bloqueados e suporte"
                onPress={() => setPrivacy(true)}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Nova publicação"
                style={{
                  minWidth: 44,
                  minHeight: 44,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={compose}
              >
                <View
                  style={{
                    borderWidth: 2,
                    borderColor: c.text,
                    borderRadius: 8,
                    padding: 1,
                  }}
                >
                  <Icon name="mingcute:add-line" size={19} />
                </View>
              </Pressable>
            </View>
          }
        />
      </View>
      <FlatList
        ref={list}
        data={posts}
        keyExtractor={(p) => String(p.id)}
        initialNumToRender={4}
        windowSize={5}
        contentContainerStyle={{
          paddingBottom: 40,
          // A faixa de treinadores reaparece ao voltar dos comentários.
          ...(Platform.OS === 'web' && { overflowAnchor: 'none' }),
        }}
        refreshing={loading && !!posts.length && pageRequested === 0}
        onRefresh={refreshFeed}
        ListHeaderComponent={
          <>
            <ActivityLink />
            <Trainers trainers={trainers} />
          </>
        }
        renderItem={({ item }) => {
          const own = String(item.autor.usuarioId) === user?.id;
          return (
            <FeedPost
              key={item.id + ':' + item.atualizadoEm}
              post={item}
              own={own}
              timezone={timezone}
              options={() => options(item, own)}
              like={() => like(item)}
            />
          );
        }}
        ListEmptyComponent={
          loading ? (
            <State loading title="Carregando publicações" />
          ) : error ? undefined : (
            <View style={{ padding: 20 }}>
              <State
                title="A primeira publicação pode ser sua"
                icon="solar:gallery-edit-linear"
              />
              <Button
                title="Compartilhar uma foto ou treino"
                onPress={compose}
              />
            </View>
          )
        }
        onEndReachedThreshold={0.6}
        onEndReached={() => {
          if (!error && !loading && next && !operation.current?.signal.aborted)
            void load(next);
        }}
        ListFooterComponent={
          error ? (
            <State
              title="Não foi possível carregar"
              onRetry={() => void load(pageRequested)}
            />
          ) : next && posts.length ? (
            <Button
              variant="ghost"
              title="Carregar mais"
              loading={loading}
              onPress={() => void load(next)}
            />
          ) : undefined
        }
      />
      <Modal visible={privacy} animationType="slide" onRequestClose={close}>
        <Privacy close={close} />
      </Modal>
    </Screen>
  );
}
