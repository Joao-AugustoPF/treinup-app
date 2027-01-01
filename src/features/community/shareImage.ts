import type { ComponentRef, RefObject } from 'react';
import { PixelRatio, Platform, type View } from 'react-native';
import { captureRef, releaseCapture } from 'react-native-view-shot';
import { isAvailableAsync, shareAsync } from 'expo-sharing';
import { dimensions, imageUri, type Format } from './art';

export async function exportImage(
  target: RefObject<ComponentRef<typeof View> | null>,
  size: Format | number,
  publish?: (uri: string) => Promise<void>,
) {
  if (!publish && !(await isAvailableAsync()))
    throw new Error('Compartilhamento indisponível neste aparelho.');
  if (!target.current) return;
  // O renderizador do iOS usa pontos. O Android espera pixels.
  const scale = Platform.OS === 'ios' ? PixelRatio.get() : 1;
  const bounds =
    typeof size === 'number'
      ? {
          width: Math.round(1080 / scale),
          height: Math.round(1080 / size / scale),
        }
      : dimensions(size, scale);
  const file = await captureRef(target, {
    format: 'jpg',
    quality: 0.94,
    result: 'tmpfile',
    ...bounds,
  });
  try {
    const uri = imageUri(file);
    if (publish) await publish(uri);
    else
      await shareAsync(uri, {
        mimeType: 'image/jpeg',
        UTI: 'public.jpeg',
        dialogTitle: 'Compartilhar imagem',
      });
  } finally {
    // Outro app pode abrir o arquivo após a seleção do destino no Android.
    if (publish || Platform.OS === 'ios') releaseCapture(file);
  }
}
