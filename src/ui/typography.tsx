import { Text, View, type TextProps } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { font } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';

type AppTextProps = TextProps & {
  size?: number;
  color?: string;
  weight?: keyof typeof font;
};

export function AppText({
  size = 14,
  color,
  weight = 'regular',
  style,
  ...props
}: AppTextProps) {
  const colors = useColors();
  return (
    <Text
      {...props}
      style={[
        {
          color: color ?? colors.text,
          fontFamily: font[weight],
          fontSize: size,
          lineHeight: Math.ceil(size * 1.38),
          letterSpacing: size > 17 ? -0.5 : -0.1,
        },
        style,
      ]}
    />
  );
}

export function Brand({
  large = false,
  inverse = false,
}: {
  large?: boolean;
  inverse?: boolean;
}) {
  const size = large ? 38 : 33;
  const textSize = large ? 26 : 23;
  const blue = inverse ? '#32ADFF' : '#0090F5';
  return (
    <View
      accessible
      accessibilityLabel="TreinOPP"
      style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
    >
      <Svg viewBox="0 0 1024 1024" width={size} height={size}>
        <Path
          fill={blue}
          d="m18 568c-29.3 0.6 135-102.1 518-281.5 135.7-63.6 397.4-238.1 457-187.5 96 81.5-279.8 894.3-369.1 833.9-27.7-18.7 127.8-303.7 62.3-431.2-95.9-186.7-603.7 65-668.2 66.3z"
        />
      </Svg>
      <AppText
        weight="extra"
        color={inverse ? '#FFFFFF' : undefined}
        size={textSize}
        maxFontSizeMultiplier={1.4}
        style={{ letterSpacing: -1.1, transform: [{ skewX: '-7deg' }] }}
      >
        Trein<Text style={{ color: blue }}>OPP</Text>
      </AppText>
    </View>
  );
}
