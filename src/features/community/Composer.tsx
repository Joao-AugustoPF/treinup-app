import { type ComponentRef, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Picker from 'expo-image-picker';
import { exportImage } from './shareImage';
import {
  AppText,
  Button,
  Field,
  Header,
  Icon,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { useStudent } from '@/src/context/StudentContext';
import { useProfile } from '@/src/context/ProfileContext';
import { uploadImage } from '@/src/services/files';
import {
  publish,
  completedWorkouts,
  shareableWorkout,
} from '@/src/services/community';
import { workoutId } from '../workouts/session';
import { Artwork, palettes } from './Artwork';
import { formats, workoutStats, type Format, type WorkoutStats } from './art';

type Destination = 'community' | 'device';

export function Composer() {
  const router = useRouter();
  const { academy, student, timezone, name } = useStudent();
  const { profile } = useProfile();
  const { workout } = useLocalSearchParams<{ workout?: string }>();
  const [id, select] = useState(workoutId(workout));
  const [list, setList] =
    useState<Awaited<ReturnType<typeof completedWorkouts>>>();
  const [stats, setStats] = useState<WorkoutStats>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [photo, setPhoto] = useState<string>();
  const [ready, setReady] = useState(false);
  const [review, setReview] = useState(false);
  const [busy, setBusy] = useState<Destination>();
  const [format, setFormat] = useState<Format>('Feed');
  const [palette, setPalette] = useState<keyof typeof palettes>('Azul');
  const target = useRef<ComponentRef<typeof View>>(null);
  const locked = useRef(false);
  const mounted = useRef(true);
  const c = useColors();
  const { width, height } = useWindowDimensions();
  const artWidth = Math.min(
    width - 44,
    review ? 266 : 360,
    Math.max(180, (height * (review ? 0.39 : 0.52) * 1080) / formats[format]),
  );
  const hasImage = !!stats || !!photo;
  const canExport = hasImage && (!photo || ready) && (!id || !!stats) && !busy;
  const isPublic = profile?.privacy.publicProfile === true;
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  useEffect(() => {
    const ctrl = new AbortController();
    if (id) {
      void shareableWorkout(academy, id, ctrl.signal)
        .then((data) => {
          if (!ctrl.signal.aborted)
            setStats(workoutStats(data, student, timezone));
        })
        .catch(() => {
          if (!ctrl.signal.aborted) setFailed(true);
        });
    } else {
      void completedWorkouts(academy, student, ctrl.signal)
        .then((data) => {
          if (!ctrl.signal.aborted) setList(data);
        })
        .catch(() => {
          if (!ctrl.signal.aborted) setFailed(true);
        });
    }
    return () => ctrl.abort();
  }, [academy, student, timezone, id, retry]);

  function changeWorkout(next: number | null) {
    setFailed(false);
    setStats(undefined);
    select(next);
    setTitle('');
  }
  async function choose(camera: boolean) {
    try {
      if (camera && !(await Picker.requestCameraPermissionsAsync()).granted) {
        Alert.alert('Autorize a câmera nos ajustes ou escolha uma foto.');
        return;
      }
      const options: Picker.ImagePickerOptions = {
        mediaTypes: ['images'],
        // No Android, 1 permite copiar o original sem decodificá-lo e recomprimi-lo.
        // Só o JPEG renderizado da prévia sai do aparelho.
        quality: 1,
        exif: false,
      };
      const result = camera
        ? await Picker.launchCameraAsync(options)
        : await Picker.launchImageLibraryAsync(options);
      if (!result.canceled && result.assets[0].uri !== photo) {
        setReady(false);
        setPhoto(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Não foi possível abrir a foto.');
    }
  }

  async function send(destination: Destination) {
    if (!canExport || locked.current || !target.current) return;
    if (destination === 'community' && !isPublic) return;
    locked.current = true;
    setBusy(destination);
    try {
      await exportImage(
        target,
        format,
        destination === 'community'
          ? async (uri) => {
              if (!mounted.current) return;
              const imageId = await uploadImage(
                Number(academy),
                uri,
                'image/jpeg',
              );
              if (!mounted.current) return;
              await publish(academy, caption, imageId);
              if (mounted.current) router.dismissTo('/community');
            }
          : undefined,
      );
    } catch (error) {
      if (mounted.current)
        Alert.alert(
          'Não foi possível compartilhar',
          error instanceof Error ? error.message : 'Tente de novo.',
        );
    } finally {
      locked.current = false;
      if (mounted.current) setBusy(undefined);
    }
  }
  function changeStep(next: boolean) {
    if (busy) return;
    setReady(false);
    setReview(next);
  }
  return (
    <Screen key={review ? 'review' : 'edit'} style={{ gap: 14 }}>
      <Header
        title={
          review ? 'Compartilhar' : hasImage ? 'Criar arte' : 'Nova publicação'
        }
        onBack={() => (review ? changeStep(false) : router.back())}
        right={
          hasImage && !review ? (
            <Button
              style={{ minHeight: 44 }}
              title="Avançar"
              disabled={!canExport}
              onPress={() => changeStep(true)}
            />
          ) : undefined
        }
      />
      <View pointerEvents={busy ? 'none' : 'auto'} style={{ gap: 14 }}>
        {id && !stats && !failed && <State title="Carregando treino" loading />}
        {failed && (
          <State
            title="Treino indisponível"
            onRetry={() => {
              setFailed(false);
              setRetry((v) => v + 1);
            }}
          />
        )}
        {!review && !id && !!list?.length && (
          <View style={{ gap: 9 }}>
            <AppText weight="semibold" size={16}>
              Treinos concluídos
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 10 }}
            >
              {list.map((w) => (
                <Pressable
                  key={w.id}
                  accessibilityRole="button"
                  onPress={() => changeWorkout(w.id)}
                  style={{
                    width: 168,
                    padding: 13,
                    borderRadius: 14,
                    backgroundColor: c.soft,
                    gap: 6,
                  }}
                >
                  <Icon name="solar:dumbbell-large-linear" color={c.primary} />
                  <AppText weight="semibold" numberOfLines={2}>
                    {w.nome}
                  </AppText>
                  <AppText color={c.sub} size={12}>
                    {new Date(w.concluidoEm!).toLocaleDateString('pt-BR', {
                      timeZone: timezone,
                    })}
                  </AppText>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}
        {hasImage && (
          <>
            <View
              style={{
                alignSelf: 'center',
                borderRadius: 14,
                overflow: 'hidden',
              }}
            >
              <Artwork
                target={target}
                width={artWidth}
                format={format}
                palette={palette}
                stats={stats}
                title={title.trim() || (stats ? 'Treino feito!' : '')}
                uri={photo}
                onLoad={() => setReady(true)}
                onError={() => {
                  setPhoto(undefined);
                  setReview(false);
                  setReady(false);
                  Alert.alert('Escolha outra foto.');
                }}
              />
            </View>
            {!review && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    borderRadius: 12,
                    backgroundColor: c.muted,
                    padding: 3,
                  }}
                >
                  {(Object.keys(formats) as Format[]).map((x) => (
                    <Pressable
                      key={x}
                      accessibilityRole="button"
                      accessibilityState={{ selected: format === x }}
                      onPress={() => setFormat(x)}
                      style={{
                        minHeight: 44,
                        justifyContent: 'center',
                        paddingHorizontal: 12,
                        borderRadius: 9,
                        backgroundColor:
                          format === x ? c.surface : 'transparent',
                      }}
                    >
                      <AppText
                        weight="semibold"
                        color={format === x ? c.primary : c.sub}
                      >
                        {x}
                      </AppText>
                    </Pressable>
                  ))}
                </View>
                {(!!stats || !!title.trim()) && (
                  <View style={{ flexDirection: 'row' }}>
                    {(Object.keys(palettes) as (keyof typeof palettes)[]).map(
                      (x) => (
                        <Pressable
                          key={x}
                          onPress={() => setPalette(x)}
                          accessibilityRole="button"
                          accessibilityLabel={'Estilo ' + x}
                          accessibilityState={{ selected: palette === x }}
                          style={{ padding: 5 }}
                        >
                          <View
                            style={{
                              borderRadius: 18,
                              padding: 3,
                              borderWidth: 2,
                              borderColor:
                                palette === x ? c.primary : 'transparent',
                            }}
                          >
                            <View
                              style={{
                                width: 24,
                                height: 24,
                                borderRadius: 12,
                                backgroundColor: palettes[x][0],
                              }}
                            />
                          </View>
                        </Pressable>
                      ),
                    )}
                  </View>
                )}
              </View>
            )}
          </>
        )}
        {!review && (
          <>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Button
                variant="secondary"
                style={{ flex: 1 }}
                icon="solar:gallery-edit-linear"
                title={photo ? 'Trocar foto' : 'Galeria'}
                onPress={() => void choose(false)}
              />
              <Button
                variant="secondary"
                style={{ flex: 1 }}
                icon="solar:camera-bold"
                title="Câmera"
                onPress={() => void choose(true)}
              />
            </View>
            {(!!photo || !!id) && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 12,
                }}
              >
                {id && (
                  <Button
                    variant="ghost"
                    title="Trocar treino"
                    onPress={() => changeWorkout(null)}
                  />
                )}
                {photo && (
                  <Button
                    variant="ghost"
                    title="Remover foto"
                    onPress={() => setPhoto(undefined)}
                  />
                )}
              </View>
            )}
            {hasImage && (
              <Field
                label="Título na imagem"
                maxLength={38}
                placeholder={stats ? 'Treino feito!' : 'Opcional'}
                value={title}
                onChangeText={setTitle}
              />
            )}
          </>
        )}
        {hasImage && review && (
          <>
            <Button
              title="Instagram e outros apps"
              variant="secondary"
              icon="solar:upload-bold"
              disabled={!canExport}
              loading={busy === 'device'}
              onPress={() => void send('device')}
            />
            <View
              style={{
                gap: 12,
                borderTopWidth: 1,
                borderColor: c.line,
                paddingTop: 15,
              }}
            >
              <AppText weight="semibold">Comunidade · {name}</AppText>
              {isPublic ? (
                <>
                  <Field
                    label="Legenda"
                    placeholder="Como foi o treino?"
                    maxLength={1000}
                    multiline
                    value={caption}
                    onChangeText={setCaption}
                  />
                  <Button
                    title="Publicar na comunidade"
                    loading={busy === 'community'}
                    disabled={!canExport}
                    onPress={() =>
                      Alert.alert(
                        'Publicar em ' + name + '?',
                        'Os membros verão seu nome, a imagem e a legenda. Compartilhe apenas fotos autorizadas.',
                        [
                          { text: 'Cancelar', style: 'cancel' },
                          {
                            text: 'Publicar',
                            onPress: () => void send('community'),
                          },
                        ],
                      )
                    }
                  />
                </>
              ) : (
                <>
                  <AppText color={c.sub}>
                    {profile
                      ? 'Ative o perfil público para publicar na comunidade.'
                      : 'Verificando privacidade do perfil.'}
                  </AppText>
                  {profile && (
                    <Button
                      title="Ajustar privacidade"
                      variant="ghost"
                      onPress={() => router.push('/profile/privacy')}
                    />
                  )}
                </>
              )}
            </View>
          </>
        )}
      </View>
    </Screen>
  );
}
