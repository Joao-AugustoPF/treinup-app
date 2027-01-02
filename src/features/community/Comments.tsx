import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type AlertButton,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { randomUUID } from 'expo-crypto';
import Svg, { Path } from 'react-native-svg';

import { font } from '@/constants/theme';
import { useStudent } from '@/src/context/StudentContext';
import { useAuth } from '@/src/context/AuthContext';
import { useNotifications } from '@/src/context/NotificationContext';
import { useProfile } from '@/src/context/ProfileContext';
import {
  blockAuthor,
  commentOnPost,
  comments,
  getPost,
  removeComment,
  reportComment,
  type Comment,
} from '@/src/services/community';
import { AppText, Button, Header, Screen, State, useColors } from '@/src/ui';
import { useResource } from '../agenda/useResource';
import { Avatar } from '@/src/components/Avatar';

export function Comments() {
  const { academy } = useStudent();
  const { post } = useLocalSearchParams<{ post: string }>();
  return <Thread id={Number(post)} key={academy + ':' + post} />;
}

function Thread({ id }: { id: number }) {
  const c = useColors();
  const router = useRouter();
  const { bottom, top } = useSafeAreaInsets();
  const { academy, timezone } = useStudent();
  const { user } = useAuth();
  const { profile } = useProfile();
  const { refreshNotifications } = useNotifications();
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const retry = useRef<{ text: string; key: string } | null>(null);
  const list = useRef<FlatList<Comment>>(null);
  const { data, loading, error, refresh } = useResource(
    useCallback(
      async (signal: AbortSignal) => {
        const [post, thread] = await Promise.all([
          getPost(academy, id, signal),
          comments(academy, id, page, signal),
        ]);
        return { post, thread };
      },
      [academy, id, page],
    ),
  );
  const post = data?.post;
  const own = String(post?.autor.usuarioId) === user?.id;
  const text = draft.trim();
  const disabled = busy || loading || !text;
  const back = () =>
    router.canGoBack() ? router.back() : router.replace('/community');

  async function change(
    action: () => Promise<unknown>,
    sent = false,
    leave = false,
  ) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      await action();
      if (sent) {
        retry.current = null;
        setDraft('');
        Keyboard.dismiss();
      } else void refreshNotifications();
      if (leave) {
        back();
        return;
      }
      if (page) setPage(0);
      else {
        list.current?.scrollToOffset({ offset: 0, animated: false });
        await refresh();
      }
    } catch (failure) {
      Alert.alert(
        sent ? 'Não foi possível comentar' : 'Não foi possível atualizar',
        failure instanceof Error ? failure.message : 'Tente novamente.',
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function send() {
    if (disabled) return;
    void change(() => {
      if (retry.current?.text !== text)
        retry.current = { text, key: randomUUID() };
      return commentOnPost(academy, id, text, retry.current.key);
    }, true);
  }

  function options(item: Comment) {
    const mine = String(item.autor.usuarioId) === user?.id;
    const actions: AlertButton[] = [];
    const confirm = (
      title: string,
      action: () => Promise<unknown>,
      leave = false,
    ) =>
      Alert.alert(title, undefined, [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          style: 'destructive',
          onPress: () => void change(action, false, leave),
        },
      ]);
    if (own || mine)
      actions.push({
        text: 'Excluir',
        style: 'destructive',
        onPress: () =>
          confirm('Excluir comentário?', () =>
            removeComment(academy, id, item.id),
          ),
      });
    if (!mine) {
      actions.push({
        text: 'Denunciar',
        onPress: () =>
          confirm('Ocultar e enviar para análise da academia?', () =>
            reportComment(academy, id, item.id),
          ),
      });
      if (!own)
        actions.push({
          text: 'Bloquear perfil',
          style: 'destructive',
          onPress: () =>
            confirm(
              'Bloquear ' + item.autor.nome + '?',
              () => blockAuthor(academy, item.autor.usuarioId, true),
              post?.autor.usuarioId === item.autor.usuarioId,
            ),
        });
    }
    actions.push({ text: 'Cancelar', style: 'cancel' });
    Alert.alert(item.autor.nome, undefined, actions);
  }
  return (
    <Screen scroll={false} style={{ gap: 4, paddingBottom: 0 }}>
      <Header title="Comentários" onBack={back} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={top}
      >
        {error ? (
          <State
            title="Publicação indisponível"
            message={error}
            onRetry={() => void refresh()}
          />
        ) : !post || !data ? (
          <State title="Carregando comentários" loading />
        ) : (
          <>
            <FlatList
              ref={list}
              style={{ flex: 1 }}
              data={data.thread.items}
              keyExtractor={(item) => String(item.id)}
              refreshing={loading}
              onRefresh={() => void refresh()}
              keyboardDismissMode="on-drag"
              keyboardShouldPersistTaps="handled"
              ListHeaderComponent={
                <View
                  style={[
                    styles.row,
                    {
                      borderBottomColor: c.line,
                      borderBottomWidth: 1,
                      paddingBottom: 18,
                      marginBottom: 6,
                    },
                  ]}
                >
                  <Avatar
                    size={48}
                    name={post.autor.nome}
                    photo={post.midiaId ?? post.autor.fotoId}
                  />
                  <View style={styles.content}>
                    <AppText weight="bold" size={15}>
                      {post.autor.nome}
                    </AppText>
                    <AppText color={c.sub} numberOfLines={3}>
                      {post.conteudo}
                    </AppText>
                  </View>
                </View>
              }
              ListEmptyComponent={
                <State
                  title={page ? 'Fim da conversa' : 'Ainda sem comentários'}
                  message={page ? undefined : 'Que tal começar a conversa?'}
                />
              }
              renderItem={({ item }) => (
                <View style={styles.row}>
                  <Avatar
                    size={38}
                    name={item.autor.nome}
                    photo={item.autor.fotoId}
                  />
                  <View style={styles.content}>
                    <View
                      style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <AppText weight="semibold">{item.autor.nome}</AppText>
                      {item.autor.usuarioId === post.autor.usuarioId && (
                        <AppText size={12} weight="semibold" color={c.primary}>
                          Autor
                        </AppText>
                      )}
                    </View>
                    <AppText size={15} selectable>
                      {item.conteudo}
                    </AppText>
                    <AppText size={12} color={c.sub}>
                      {new Date(item.criadoEm).toLocaleString('pt-BR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                        timeZone: timezone,
                      })}
                    </AppText>
                  </View>
                  <Pressable
                    disabled={busy}
                    onPress={() => options(item)}
                    style={styles.action}
                    accessibilityRole="button"
                    accessibilityLabel={
                      'Opções do comentário de ' + item.autor.nome
                    }
                  >
                    <AppText weight="bold" color={c.sub}>
                      •••
                    </AppText>
                  </Pressable>
                </View>
              )}
              ListFooterComponent={
                <View style={{ gap: 4 }}>
                  {page > 0 && (
                    <Button
                      title="Mais recentes"
                      variant="ghost"
                      disabled={busy || loading}
                      onPress={() => setPage(page - 1)}
                    />
                  )}
                  {(page + 1) * 20 < data.thread.total && (
                    <Button
                      title="Mais antigos"
                      variant="ghost"
                      disabled={busy || loading}
                      onPress={() => setPage(page + 1)}
                    />
                  )}
                </View>
              }
            />
            <View
              style={{
                paddingTop: 10,
                borderTopWidth: 1,
                borderTopColor: c.line,
                paddingBottom: Math.max(10, bottom),
              }}
            >
              {profile?.privacy.publicProfile ? (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <TextInput
                    accessibilityLabel="Comentário"
                    placeholder="Adicione um comentário…"
                    placeholderTextColor={c.sub}
                    editable={!busy}
                    maxLength={500}
                    multiline
                    value={draft}
                    onChangeText={setDraft}
                    style={[
                      styles.input,
                      { backgroundColor: c.muted, color: c.text },
                    ]}
                  />
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Enviar comentário"
                    accessibilityState={{ disabled, busy }}
                    disabled={disabled}
                    onPress={send}
                    style={[
                      styles.action,
                      {
                        borderRadius: 22,
                        backgroundColor: disabled ? c.soft : c.primary,
                      },
                    ]}
                  >
                    {busy ? (
                      <ActivityIndicator color={c.primary} />
                    ) : (
                      <Svg width={24} height={24} viewBox="0 0 24 24">
                        <Path
                          d="M12 20V4m-7 7 7-7 7 7"
                          stroke={disabled ? c.primary : '#fff'}
                          strokeWidth={2.2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    )}
                  </Pressable>
                </View>
              ) : (
                <Button
                  title="Ativar perfil público para comentar"
                  variant="secondary"
                  onPress={() => router.push('/profile/privacy')}
                />
              )}
              {draft.length >= 450 && (
                <AppText size={12} color={c.sub}>
                  {draft.length} / 500
                </AppText>
              )}
            </View>
          </>
        )}
      </KeyboardAvoidingView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, paddingVertical: 13 },
  content: { flex: 1, gap: 4 },
  action: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    minHeight: 46,
    maxHeight: 118,
    borderRadius: 23,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontFamily: font.regular,
    fontSize: 15,
  },
});
