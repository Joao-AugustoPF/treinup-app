import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  type ScrollViewInstance,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { ReactNode, Ref } from 'react';
import { useColors } from '@/hooks/useColors';
import { Icon } from './Icon';
import { Button, IconButton } from './controls';
import { AppText } from './typography';
type SectionProps = { children: ReactNode; style?: StyleProp<ViewStyle> };
type ScreenProps = SectionProps & {
  scroll?: boolean;
  scrollRef?: Ref<ScrollViewInstance>;
  scrollEnabled?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
};

export function Screen({
  children,
  scroll = true,
  scrollRef,
  scrollEnabled = true,
  refreshing = false,
  onRefresh,
  style,
}: ScreenProps) {
  const c = useColors();
  const content: StyleProp<ViewStyle> = [
    {
      paddingHorizontal: 20,
      paddingBottom: 32,
      gap: 16,
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
    },
    style,
  ];
  const refreshControl = onRefresh ? (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={[c.primary]}
      tintColor={c.primary}
    />
  ) : undefined;
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: c.bg }}
      edges={['top', 'left', 'right']}
    >
      {scroll ? (
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          scrollEnabled={scrollEnabled}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          refreshControl={refreshControl}
          contentContainerStyle={[{ flexGrow: 1 }, content]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, content]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

export function Card({ children, style }: SectionProps) {
  const c = useColors();
  return (
    <View
      style={[
        {
          backgroundColor: c.surface,
          borderRadius: 16,
          padding: 16,
          borderWidth: 1,
          borderColor: c.line,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Header({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  const c = useColors();
  return (
    <View
      style={{
        minHeight: 62,
        paddingTop: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
      }}
    >
      {onBack && (
        <View style={{ marginLeft: -12 }}>
          <IconButton
            name="solar:alt-arrow-left-linear"
            label="Voltar"
            onPress={onBack}
            color={c.text}
          />
        </View>
      )}
      <AppText
        accessibilityRole="header"
        size={onBack ? 21 : 25}
        weight="bold"
        style={{ flex: 1 }}
      >
        {title}
      </AppText>
      {right}
    </View>
  );
}

export function State({
  title,
  message,
  loading,
  onRetry,
  icon,
}: {
  title: string;
  message?: string;
  loading?: boolean;
  onRetry?: () => void;
  icon?: string;
}) {
  const c = useColors();
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ paddingVertical: 25, gap: 9, alignItems: 'center' }}
    >
      {loading ? (
        <ActivityIndicator size="small" color={c.primary} />
      ) : (
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 16,
            backgroundColor: c.soft,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon
            name={icon ?? 'solar:info-circle-bold-duotone'}
            color={c.primary}
            size={27}
          />
        </View>
      )}
      <AppText size={16} weight="semibold" style={{ textAlign: 'center' }}>
        {title}
      </AppText>
      {message && (
        <AppText color={c.sub} style={{ textAlign: 'center', maxWidth: 370 }}>
          {message}
        </AppText>
      )}
      {onRetry && (
        <Button
          title="Tentar novamente"
          variant="secondary"
          onPress={onRetry}
        />
      )}
    </View>
  );
}
