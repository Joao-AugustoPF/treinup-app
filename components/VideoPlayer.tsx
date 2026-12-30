import { useVideoPlayer, VideoView } from 'expo-video';
import { useEvent } from 'expo';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  type StyleProp,
  type ViewStyle,
  View,
} from 'react-native';
import { Button, Text } from 'react-native-paper';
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
    return <Button onPress={retry}>Reabrir vídeo</Button>;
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
  const [source, setSource] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const retry = () => setAttempt((v) => v + 1);
  useEffect(() => {
    const controller = new AbortController();
    setSource(undefined);
    setFailed(false);
    mediaUrl(academyId, fileId, controller.signal)
      .then((url) => {
        if (!controller.signal.aborted) setSource(url);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [academyId, fileId, attempt]);

  if (failed)
    return (
      <View>
        <Text>Não foi possível carregar o vídeo.</Text>
        <Button onPress={retry}>Tentar novamente</Button>
      </View>
    );
  if (!source)
    return <ActivityIndicator accessibilityLabel="Carregando vídeo" />;
  return <Playback source={source} retry={retry} style={style} />;
}
