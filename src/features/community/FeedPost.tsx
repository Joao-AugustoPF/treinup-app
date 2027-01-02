import { useRouter } from 'expo-router';
import { type ComponentRef, useRef, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { exportImage } from './shareImage';
import { AppText, Icon, useColors } from '@/src/ui';
import type { Post } from '@/src/services/community';
import { Avatar } from '@/src/components/Avatar';

type Props = {
  post: Post;
  own: boolean;
  timezone: string;
  options: () => void;
  like: () => Promise<void>;
};

export function FeedPost({ post, own, timezone, options, like }: Props) {
  const c = useColors();
  const router = useRouter();
  const count = post.comentarios ?? 0;
  const [expanded, setExpanded] = useState(false);
  const [failedUri, setFailedUri] = useState<string>();
  const failed = !!failedUri && failedUri === post.image;
  const [ratio, setRatio] = useState<number>();
  const [busy, setBusy] = useState(false);
  const lastTap = useRef(0);
  const target = useRef<ComponentRef<typeof View>>(null);
  const { autor, conteudo, curtida, curtidas } = post;
  const longCaption = conteudo.length > 95 || conteudo.split('\n').length > 2;
  const date = new Date(post.criadoEm).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'short',
    timeZone: timezone,
  });
  const role = {
    admin: 'Administração',
    treinador: 'Treinador',
    recepcao: 'Recepção',
    aluno: 'Aluno',
  }[autor.papel];
  const color = curtida ? '#ED355D' : c.text;
  async function react() {
    if (busy) return;
    setBusy(true);
    try {
      await like();
    } finally {
      setBusy(false);
    }
  }
  function tap() {
    const now = Date.now();
    if (now - lastTap.current < 310 && !curtida) void react();
    lastTap.current = now;
  }
  async function share() {
    if (!own || !ratio || !target.current || busy) return;
    setBusy(true);
    try {
      await exportImage(target, ratio);
    } catch {
      Alert.alert('Não foi possível compartilhar esta imagem.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <View
      style={{
        borderBottomColor: c.line,
        borderBottomWidth: StyleSheet.hairlineWidth,
        paddingBottom: 17,
      }}
    >
      <View style={[styles.header, { paddingVertical: 12 }]}>
        <Avatar photo={autor.fotoId} name={autor.nome} />
        <View style={{ flex: 1 }}>
          <AppText weight="bold" size={15}>
            {autor.nome}
          </AppText>
          <AppText size={12} color={c.sub}>
            {own ? 'Você' : role} · {date}
          </AppText>
        </View>
        <Pressable
          accessibilityLabel={'Opções da publicação de ' + autor.nome}
          accessibilityRole="button"
          style={styles.action}
          onPress={options}
        >
          <AppText weight="bold" size={18}>
            •••
          </AppText>
        </Pressable>
      </View>
      {post.image && !failed && (
        <Pressable onPress={tap} accessible={false}>
          <View
            ref={target}
            collapsable={false}
            style={{
              aspectRatio: ratio ?? 1,
              width: '100%',
              backgroundColor: c.muted,
            }}
          >
            <Image
              source={{ uri: post.image }}
              accessibilityLabel={'Imagem de ' + autor.nome}
              style={StyleSheet.absoluteFill}
              resizeMode="contain"
              resizeMethod="resize"
              onLoad={(e) => {
                const source = e.nativeEvent.source;
                const measure = (w: number, h: number) => {
                  if (w && h) setRatio(Math.max(0.55, Math.min(2, w / h)));
                };
                if (source?.width && source?.height)
                  measure(source.width, source.height);
                else if (post.image)
                  Image.getSize(post.image, measure, () =>
                    setFailedUri(post.image),
                  );
              }}
              onError={() => setFailedUri(post.image)}
            />
          </View>
        </Pressable>
      )}
      {(post.imageUnavailable || failed) && (
        <AppText style={{ margin: 16 }} color={c.sub}>
          Imagem indisponível. Puxe para atualizar.
        </AppText>
      )}
      {!post.midiaId && (
        <AppText style={{ paddingHorizontal: 18, paddingBottom: 8 }} size={17}>
          {conteudo}
        </AppText>
      )}
      <View style={styles.header}>
        <Pressable
          accessibilityLabel={curtida ? 'Descurtir' : 'Curtir'}
          accessibilityRole="button"
          accessibilityState={{ selected: curtida, disabled: busy }}
          disabled={busy}
          onPress={() => void react()}
          style={{
            minHeight: 46,
            minWidth: 44,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Svg width={26} height={26} viewBox="0 0 24 24">
            <Path
              d="M12 21S2 15.3 2 8.8A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 10 2.8C22 15.3 12 21 12 21Z"
              stroke={color}
              strokeWidth={1.75}
              fill={curtida ? color : 'none'}
              strokeLinejoin="round"
            />
          </Svg>
          <AppText weight="semibold" size={14}>
            {curtidas
              ? curtidas + (curtidas === 1 ? ' curtida' : ' curtidas')
              : 'Curtir'}
          </AppText>
        </Pressable>
        <Pressable
          accessibilityLabel={
            count +
            (count === 1 ? ' comentário' : ' comentários') +
            ', abrir conversa'
          }
          accessibilityRole="button"
          onPress={() =>
            router.push({
              pathname: '/comments',
              params: { post: String(post.id) },
            })
          }
          style={[
            styles.action,
            { flexDirection: 'row', gap: 6, marginLeft: 4 },
          ]}
        >
          <Svg width={25} height={25} viewBox="0 0 24 24">
            <Path
              d="M21.5 11.5a9.5 9.5 0 0 1-9.5 9.3 10 10 0 0 1-4.2-.9L2 21.5l1.6-5.6a9.2 9.2 0 0 1-1.1-4.4 9.5 9.5 0 0 1 19 0Z"
              stroke={c.text}
              strokeWidth={1.8}
              fill="none"
              strokeLinejoin="round"
            />
          </Svg>
          <AppText weight="semibold" size={14}>
            {count || 'Comentar'}
          </AppText>
        </Pressable>
        <View style={{ flex: 1 }} />
        {own && !!ratio && !failed && Platform.OS !== 'web' && (
          <Pressable
            disabled={busy}
            onPress={() => void share()}
            accessibilityRole="button"
            accessibilityLabel="Compartilhar minha imagem"
            style={styles.action}
          >
            <Icon name="solar:upload-bold" size={23} />
          </Pressable>
        )}
      </View>
      {!!post.midiaId && !!conteudo && (
        <View style={{ paddingHorizontal: 18 }}>
          <AppText numberOfLines={expanded || !longCaption ? undefined : 3}>
            <AppText weight="bold">{autor.nome} </AppText>
            {conteudo}
          </AppText>
          {longCaption && (
            <Pressable
              accessibilityRole="button"
              style={{ minHeight: 40, justifyContent: 'center' }}
              onPress={() => setExpanded(!expanded)}
            >
              <AppText color={c.sub}>
                {expanded ? 'Ver menos' : 'Ver mais'}
              </AppText>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  header: {
    paddingLeft: 18,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  action: {
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
