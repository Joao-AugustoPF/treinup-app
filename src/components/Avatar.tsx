import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { useStudent } from '@/src/context/StudentContext';
import { mediaUrl } from '@/src/services/files';
import { AppText, useColors } from '@/src/ui';

export function Avatar({
  photo,
  name,
  size = 40,
}: {
  photo: number | null | undefined;
  name: string;
  size?: number;
}) {
  const { academy } = useStudent();
  const c = useColors();
  const [source, setImage] = useState<{
    academy: string;
    id: number;
    uri: string;
  }>();
  const image =
    source && source.academy === academy && source.id === photo
      ? source.uri
      : undefined;
  useEffect(() => {
    if (!photo) return;
    const controller = new AbortController();
    void mediaUrl(Number(academy), photo, controller.signal)
      .then((uri) => {
        if (!controller.signal.aborted) setImage({ academy, id: photo, uri });
      })
      .catch(() => {
        if (!controller.signal.aborted) setImage(undefined);
      });
    return () => controller.abort();
  }, [academy, photo]);
  const shape = { width: size, height: size, borderRadius: size / 2 };
  if (image)
    return (
      <Image
        source={{ uri: image }}
        style={shape}
        resizeMethod="resize"
        onError={() => setImage(undefined)}
      />
    );
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
  return (
    <View
      style={{
        ...shape,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: c.soft,
      }}
    >
      <AppText
        weight="bold"
        color={c.primary}
        size={size * 0.36}
        maxFontSizeMultiplier={1.3}
      >
        {initials}
      </AppText>
    </View>
  );
}
