import { memo } from 'react';
import { Platform } from 'react-native';
import { SvgXml } from 'react-native-svg';

import catalog from '@/assets/icons.json';
import { useColors } from '@/hooks/useColors';

type Glyph = { width: number; height: number; body: string };
const icons: Record<string, Glyph> = catalog;

export const Icon = memo(function Icon({
  name,
  size = 22,
  color,
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  const colors = useColors();
  const { width, height, body } =
    icons[name] ?? icons['solar:info-circle-bold'];
  const xml = `<svg viewBox="0 0 ${width} ${height}">${body}</svg>`;
  return (
    <SvgXml
      xml={xml}
      width={size}
      height={size}
      color={color ?? colors.text}
      aria-hidden
      accessible={Platform.OS === 'web' ? undefined : false}
    />
  );
});
