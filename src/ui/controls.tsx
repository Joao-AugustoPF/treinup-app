import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { font } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { Icon } from './Icon';
import { AppText } from './typography';

type Action = { onPress: () => void; disabled?: boolean };

export function IconButton({
  name,
  label,
  onPress,
  disabled,
  color,
}: Action & { name: string; label: string; color?: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 44,
        minWidth: 44,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? 0.4 : pressed ? 0.6 : 1,
      })}
    >
      <Icon name={name} size={23} color={color} />
    </Pressable>
  );
}

type ButtonProps = Action & {
  title: string;
  accessibilityHint?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  foreground?: string;
  icon?: string;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};
export function Button({
  title,
  accessibilityHint,
  onPress,
  variant = 'primary',
  foreground,
  icon,
  loading = false,
  disabled = false,
  style,
}: ButtonProps) {
  const c = useColors();
  const locked = disabled || loading;
  const filled = variant === 'primary' || variant === 'danger';
  const color =
    foreground ??
    (filled ? '#FFFFFF' : variant === 'ghost' ? c.primary : c.text);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={accessibilityHint}
      aria-busy={loading}
      disabled={locked}
      style={({ pressed }) => [
        {
          minHeight: filled ? 50 : 44,
          borderRadius: 11,
          paddingHorizontal: variant === 'ghost' ? 6 : 15,
          paddingVertical: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          backgroundColor: filled
            ? variant === 'danger'
              ? '#B32232'
              : '#195EC3'
            : 'transparent',
          borderWidth: variant === 'secondary' ? 1 : 0,
          borderColor: c.line,
        },
        style,
        { opacity: locked && !loading ? 0.48 : pressed ? 0.78 : 1 },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={color} />
      ) : icon ? (
        <Icon name={icon} size={20} color={color} />
      ) : null}
      <AppText
        weight="semibold"
        size={15}
        color={color}
        style={{ textAlign: 'center', flexShrink: 1 }}
      >
        {title}
      </AppText>
    </Pressable>
  );
}

export function Field({
  label,
  error,
  style,
  onFocus,
  onBlur,
  ...input
}: TextInputProps & { label: string; error?: string }) {
  const [focused, setFocused] = useState(false);
  const c = useColors();
  return (
    <View style={{ gap: 6 }}>
      <AppText weight="medium" size={13} color={c.sub}>
        {label}
      </AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={c.sub}
        selectionColor={c.primary}
        {...input}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[
          {
            fontSize: 16,
            fontFamily: font.regular,
            minHeight: 50,
            borderWidth: 1.25,
            borderColor: error ? c.danger : focused ? c.primary : c.line,
            color: c.text,
            backgroundColor: input.editable === false ? c.muted : c.surface,
            borderRadius: 10,
            paddingHorizontal: 13,
            paddingVertical: 11,
          },
          style,
        ]}
      />
      {!!error && (
        <AppText accessibilityRole="alert" color={c.danger} size={13}>
          {error}
        </AppText>
      )}
    </View>
  );
}
