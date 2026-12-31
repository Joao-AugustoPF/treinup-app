import { useVideoPlayer, VideoView } from 'expo-video';
import { useEvent } from 'expo';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  type StyleProp,
  type ViewStyle,
  View,
} from 'react-native';
import { AppText, Button, useColors } from '@/src/ui';
import { mediaUrl } from '@/src/services/files';

type Props = {
  academyId: number;
  fileId: number;
  style?: StyleProp<ViewStyle>;
};

function Playback({
  source,
  retry,
  style,
}: {
  source: string;
  retry: () => void;
  style: Props['style'];
}) {
  const player = useVideoPlayer(source);
  const state = useEvent(player, 'statusChange', { status: player.status });
  if (state.status === 'error')
    return <Button title="Reabrir vídeo" onPress={retry} />;
  return (
    <VideoView
      player={player}
      style={style}
      nativeControls
      contentFit="contain"
    />
  );
}

export default function VideoPlayer({ academyId, fileId, style }: Props) {
  return (
    <VideoSource
      key={academyId + ':' + fileId}
      academyId={academyId}
      fileId={fileId}
      style={style}
    />
  );
}

function VideoSource({ academyId, fileId, style }: Props) {
  const colors = useColors();
  const [result, setResult] = useState<
    { source: string } | { failed: true } | null
  >(null);
  const [attempt, setAttempt] = useState(0);
  const retry = () => {
    setResult(null);
    setAttempt((v) => v + 1);
  };
  useEffect(() => {
    const controller = new AbortController();
    mediaUrl(academyId, fileId, controller.signal)
      .then((url) => {
        if (!controller.signal.aborted) setResult({ source: url });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ failed: true });
      });
    return () => controller.abort();
  }, [academyId, fileId, attempt]);
  if (result && 'failed' in result)
    return (
      <View style={{ gap: 8 }}>
        <AppText color={colors.danger}>
          Não foi possível carregar o vídeo.
        </AppText>
        <Button title="Tentar novamente" onPress={retry} />
      </View>
    );
  if (!result)
    return (
      <ActivityIndicator
        color={colors.primary}
        accessibilityLabel="Carregando vídeo"
      />
    );
  return <Playback source={result.source} retry={retry} style={style} />;
}
