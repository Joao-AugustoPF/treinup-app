import { Pressable, View } from 'react-native';
import { AppText, Icon, useColors } from '@/src/ui';

export function ProfileRow({
  icon,
  title,
  subtitle,
  onPress,
  danger = false,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  onPress: () => void;
  danger?: boolean;
}) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 12,
      }}
    >
      <View
        style={{
          backgroundColor: c.soft,
          borderRadius: 12,
          width: 42,
          height: 42,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={23} color={danger ? c.danger : c.primary} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText weight="semibold" color={danger ? c.danger : c.text}>
          {title}
        </AppText>
        {!!subtitle && (
          <AppText size={13} color={c.sub}>
            {subtitle}
          </AppText>
        )}
      </View>
      <Icon name="solar:alt-arrow-right-linear" size={19} color={c.sub} />
    </Pressable>
  );
}
