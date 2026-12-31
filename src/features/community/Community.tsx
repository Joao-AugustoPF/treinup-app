import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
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
import { useStudent } from '@/src/context/StudentContext';
import {
  communityPosts,
  featuredTrainers,
  follow,
  likePost,
  type Post,
  type Trainer,
} from '@/src/services/community';
import { useResource } from '../agenda/useResource';

export function Community() {
  const { academy, timezone } = useStudent();
  const colors = useColors();
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const load = useCallback(
    async (signal: AbortSignal) => {
      const [feed, trainers] = await Promise.all([
        communityPosts(academy, page, signal),
        featuredTrainers(academy, signal),
      ]);
      return { ...feed, trainers };
    },
    [academy, page],
  );
  const resource = useResource(load);
  async function act(action: () => Promise<unknown>) {
    if (busy) return;
    setBusy(true);
    setError(undefined);
    try {
      await action();
      await resource.refresh();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Não foi possível concluir a ação.',
      );
    } finally {
      setBusy(false);
    }
  }
  const date = (value: string) =>
    new Intl.DateTimeFormat('pt-BR', {
      timeZone: timezone,
      dateStyle: 'medium',
    }).format(new Date(value));
  const trainer = (item: Trainer) => (
    <Card key={item.id} style={styles.trainer}>
      <AppText weight="semibold">{item.nome}</AppText>
      <Button
        title={item.seguindo ? 'Deixar de seguir' : 'Seguir'}
        variant={item.seguindo ? 'secondary' : 'primary'}
        disabled={busy}
        onPress={() => void act(() => follow(academy, item))}
      />
    </Card>
  );
  const post = (item: Post) => (
    <Card key={item.id} style={styles.card}>
      <View style={styles.author}>
        <View style={[styles.avatar, { backgroundColor: colors.soft }]}>
          <AppText weight="bold" color={colors.primary}>
            {item.autor.nome.slice(0, 1).toUpperCase()}
          </AppText>
        </View>
        <View style={styles.grow}>
          <AppText weight="semibold">{item.autor.nome}</AppText>
          <AppText size={13} color={colors.sub}>
            {date(item.criadoEm)}
          </AppText>
        </View>
      </View>
      {!!item.conteudo && <AppText>{item.conteudo}</AppText>}
      {item.image && (
        <Image
          accessibilityLabel="Imagem da publicação"
          source={{ uri: item.image }}
          resizeMode="cover"
          style={styles.image}
        />
      )}
      {item.imageUnavailable && (
        <AppText color={colors.sub}>
          Imagem indisponível. Atualize a publicação para tentar novamente.
        </AppText>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: item.curtida, disabled: busy }}
        accessibilityLabel={
          (item.curtida ? 'Retirar curtida' : 'Curtir publicação') +
          ', ' +
          item.curtidas +
          (item.curtidas === 1 ? ' curtida' : ' curtidas')
        }
        disabled={busy}
        onPress={() => void act(() => likePost(academy, item))}
        style={styles.reaction}
      >
        <Icon
          name="solar:stars-bold-duotone"
          size={21}
          color={item.curtida ? colors.primary : colors.sub}
        />
        <AppText color={item.curtida ? colors.primary : colors.sub}>
          {item.curtidas} {item.curtidas === 1 ? 'curtida' : 'curtidas'}
        </AppText>
      </Pressable>
    </Card>
  );
  return (
    <Screen
      onRefresh={() => void resource.refresh()}
      refreshing={resource.loading && !!resource.data}
    >
      <Header title="Comunidade" onBack={() => router.back()} />
      {error && <AppText color={colors.danger}>{error}</AppText>}
      {resource.loading && !resource.data && (
        <State title="Carregando comunidade" loading />
      )}
      {resource.error && (
        <State
          title="Falha ao carregar comunidade"
          message={resource.error}
          onRetry={() => void resource.refresh()}
        />
      )}
      {!!resource.data?.trainers.length && (
        <>
          <AppText weight="bold" size={20}>
            Treinadores
          </AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.row}
          >
            {resource.data.trainers.map(trainer)}
          </ScrollView>
        </>
      )}
      <AppText weight="bold" size={20}>
        Publicações
      </AppText>
      {resource.data?.items.length === 0 && (
        <State title="Nenhuma publicação por enquanto" />
      )}
      {resource.data?.items.map(post)}
      <View style={styles.row}>
        {page > 0 && (
          <Button
            title="Anterior"
            variant="secondary"
            onPress={() => setPage((p) => p - 1)}
          />
        )}
        {resource.data && (page + 1) * 20 < resource.data.total && (
          <Button
            title="Próximas"
            variant="secondary"
            onPress={() => setPage((p) => p + 1)}
          />
        )}
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  author: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  grow: { flex: 1 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trainer: { width: 190, gap: 8 },
  card: { gap: 10 },
  image: { width: '100%', height: 200, borderRadius: 12 },
  reaction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
  },
});
