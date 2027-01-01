import type { Ref, ComponentRef } from 'react';
import { Image, StyleSheet, View, type TextStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { AppText, Brand } from '@/src/ui';
import { badgeCaption, formats, type Format, type WorkoutStats } from './art';

export const palettes = {
  Azul: ['#0579DC', '#041536', '#6CF3FC'],
  Violeta: ['#923AC5', '#210E42', '#FDA4FF'],
  Verde: ['#00775A', '#04242B', '#BDFD75'],
} as const;

type Props = {
  target: Ref<ComponentRef<typeof View>>;
  width: number;
  palette: keyof typeof palettes;
  format: Format;
  uri?: string;
  stats?: WorkoutStats;
  title: string;
  onLoad: () => void;
  onError: () => void;
};

export function Artwork({
  target,
  width,
  palette,
  format,
  uri,
  title,
  stats,
  onLoad,
  onError,
}: Props) {
  const [top, base, accent] = palettes[palette];
  const height = (width * formats[format]) / 1080;
  const inset = width * 0.075;
  const story = format === 'Story';
  const label: TextStyle = { letterSpacing: 1.1, textTransform: 'uppercase' };
  const overlay = !!stats || !!title;
  return (
    <View
      ref={target}
      collapsable={false}
      accessible
      accessibilityLabel={['Prévia', title, stats && badgeCaption(stats)]
        .filter(Boolean)
        .join('. ')}
      style={{
        width,
        height,
        backgroundColor: base,
        overflow: 'hidden',
        justifyContent: 'space-between',
        paddingHorizontal: inset,
        paddingVertical: story ? height * 0.125 : inset,
      }}
    >
      {uri && (
        <Image
          key={uri}
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          resizeMethod="resize"
          onLoad={onLoad}
          onError={onError}
        />
      )}
      {overlay && (
        <Svg
          style={StyleSheet.absoluteFill}
          width={width}
          height={height}
          viewBox="0 0 300 400"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id="poster" x1="10%" y1="0%" x2="32%" y2="100%">
              <Stop offset="0" stopColor={base} stopOpacity={uri ? 0.74 : 1} />
              <Stop
                offset={0.32}
                stopColor={top}
                stopOpacity={uri ? 0.06 : 1}
              />
              <Stop
                offset={0.72}
                stopColor={base}
                stopOpacity={uri ? 0.84 : 1}
              />
              <Stop offset="1" stopColor={base} />
            </LinearGradient>
          </Defs>
          <Rect width="300" height="400" fill="url(#poster)" />
          {!uri &&
            Array.from({ length: 13 }, (_, i) => (
              <Path
                key={i}
                d="M-40 212 Q73 112 146 167 T350 0"
                transform={'translate(0,' + i * 5 + ')'}
                stroke={accent}
                strokeOpacity={0.6 - i * 0.04}
                strokeWidth="1.3"
                fill="none"
              />
            ))}
        </Svg>
      )}
      {overlay && (
        <>
          <View
            style={{
              alignSelf: 'flex-start',
              transform: [{ scale: width / 370 }],
              transformOrigin: 'left center',
            }}
          >
            <Brand inverse />
          </View>
          <View style={{ gap: inset * 0.42 }}>
            {stats && (
              <AppText
                allowFontScaling={false}
                weight="bold"
                color={accent}
                size={width * 0.038}
                style={label}
              >
                {stats.date}
              </AppText>
            )}
            <AppText
              allowFontScaling={false}
              weight="extra"
              color="#FFFFFF"
              size={width * 0.115}
              numberOfLines={2}
              adjustsFontSizeToFit
              style={{ lineHeight: width * 0.131, letterSpacing: -1 }}
            >
              {title}
            </AppText>
            {stats && (
              <View
                style={{
                  flexDirection: 'row',
                  borderTopWidth: 1,
                  borderColor: '#FFFFFF55',
                  paddingTop: inset * 0.52,
                  justifyContent: 'space-between',
                }}
              >
                {[
                  [stats.exercises, 'Exercícios'],
                  [stats.sets, 'Séries'],
                  [stats.reps, 'Repetições'],
                ].map(([value, name]) => (
                  <View key={name} style={{ maxWidth: '33%' }}>
                    <AppText
                      allowFontScaling={false}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      weight="extra"
                      color="#FFFFFF"
                      size={width * 0.093}
                    >
                      {value}
                    </AppText>
                    <AppText
                      allowFontScaling={false}
                      color="#ECF5FF"
                      weight="medium"
                      size={width * 0.039}
                    >
                      {name}
                    </AppText>
                  </View>
                ))}
              </View>
            )}
          </View>
        </>
      )}
    </View>
  );
}
