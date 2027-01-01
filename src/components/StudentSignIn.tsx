import { useRef, useState, type ComponentRef } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { font } from '@/constants/theme';
import type { StudentCredentials } from '../api/studentLogin';
import { AppText, Button, Icon } from '../ui';

type Props = {
  busy: boolean;
  loading: boolean;
  invited: boolean;
  onSubmit: (credentials: StudentCredentials) => void;
};

export function StudentSignIn({ busy, loading, invited, onSubmit }: Props) {
  const emailInput = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordInput = useRef<ComponentRef<typeof TextInput>>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState<'email' | 'password'>();
  const [error, setError] = useState('');

  function submit() {
    if (busy) return;
    if (!/^[^\s@]+@[^\s@]+$/.test(email.trim())) {
      setError('Confira seu e-mail.');
      emailInput.current?.focus();
      return;
    }
    if (!password) {
      setError('Digite sua senha.');
      passwordInput.current?.focus();
      return;
    }
    Keyboard.dismiss();
    setVisible(false);
    setError('');
    onSubmit({ email: email.trim(), password });
    setPassword('');
  }

  const inputs = {
    editable: !busy,
    autoCapitalize: 'none',
    autoCorrect: false,
    placeholderTextColor: '#ADC1D6',
    selectionColor: '#60BCFF',
    style: styles.input,
    onBlur: () => setFocused(undefined),
  } as const;

  return (
    <View style={styles.group}>
      <View style={[styles.row, focused === 'email' && styles.focus]}>
        <Icon name="solar:letter-bold-duotone" color="#93CFFF" />
        <TextInput
          {...inputs}
          ref={emailInput}
          value={email}
          accessibilityLabel="E-mail"
          placeholder="E-mail"
          autoComplete="username"
          keyboardType="email-address"
          onChangeText={(text) => {
            setEmail(text);
            setError('');
          }}
          onFocus={() => setFocused('email')}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => passwordInput.current?.focus()}
        />
      </View>
      <View style={[styles.row, focused === 'password' && styles.focus]}>
        <Icon name="solar:lock-keyhole-bold-duotone" color="#93CFFF" />
        <TextInput
          {...inputs}
          ref={passwordInput}
          value={password}
          accessibilityLabel="Senha"
          placeholder="Senha"
          autoComplete="current-password"
          secureTextEntry={!visible}
          onChangeText={(text) => {
            setPassword(text);
            setError('');
          }}
          onFocus={() => setFocused('password')}
          returnKeyType="go"
          onSubmitEditing={submit}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Ocultar senha' : 'Mostrar senha'}
          onPress={() => setVisible(!visible)}
          disabled={busy}
          style={styles.toggle}
        >
          <Icon
            name="solar:eye-bold"
            color={visible ? '#5DBBFF' : '#ADC1D6'}
            size={20}
          />
        </Pressable>
      </View>
      {!!error && (
        <AppText
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          color="#FFBBBD"
        >
          {error}
        </AppText>
      )}
      <Button
        title={invited ? 'Entrar e usar convite' : 'Entrar'}
        icon="solar:arrow-right-linear"
        disabled={busy}
        loading={loading}
        onPress={submit}
        style={styles.primary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 12 },
  row: {
    backgroundColor: '#13263A',
    borderColor: '#3B536E',
    borderWidth: 1.25,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    gap: 12,
  },
  focus: { borderColor: '#5EBCFF' },
  input: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: font.medium,
    flex: 1,
    minHeight: 53,
    paddingVertical: 12,
    paddingRight: 10,
  },
  toggle: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    minHeight: 56,
    marginTop: 4,
    borderRadius: 16,
    backgroundColor: '#0966DE',
    flexDirection: 'row-reverse',
  },
});
