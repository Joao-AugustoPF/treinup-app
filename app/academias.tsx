import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { Button, HelperText, List, Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/src/context/AuthContext';
import { useTenant } from '@/src/context/TenantContext';
import { useTheme } from '@/src/context/ThemeContext';

export default function Academies() {
  const { user, isLoading, refresh, logout } = useAuth();
  const { select, membership, acceptInvite } = useTenant();
  const { paperTheme } = useTheme();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (isLoading) return null;
  if (!user) return <Redirect href="/login" />;
  async function run(action: () => Promise<void>, goHome = true) {
    setBusy(true);
    setError('');
    try {
      await action();
      if (goHome) router.replace('/');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível concluir a operação.',
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: paperTheme.colors.background }}
    >
      <ScrollView
        contentContainerStyle={{ padding: 24, gap: 14 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text variant="headlineMedium">Meus espaços</Text>
        {user.vinculos.map((v) => (
          <List.Item
            key={v.academiaId}
            title={v.nome}
            description={[
              v.tipo === 'personal' ? 'Personal trainer' : 'Academia',
              v.academiaId === membership?.academiaId
                ? 'Selecionado'
                : v.papeis.join(' · '),
            ].join(' · ')}
            disabled={busy}
            left={(props) => <List.Icon {...props} icon="dumbbell" />}
            onPress={() => run(() => select(String(v.academiaId)))}
          />
        ))}
        <Text variant="bodyLarge">
          Peça seu código de aluno à academia ou ao personal trainer.
        </Text>
        <TextInput
          label="Código do convite"
          value={code}
          onChangeText={setCode}
          autoCapitalize="none"
          autoCorrect={false}
          mode="outlined"
          secureTextEntry
        />
        {!!error && (
          <HelperText type="error" visible>
            {error}
          </HelperText>
        )}
        <Button
          mode="contained"
          loading={busy}
          disabled={busy || !code.trim()}
          onPress={() => run(() => acceptInvite(code))}
        >
          Usar convite
        </Button>
        <Button
          disabled={busy}
          onPress={() =>
            run(async () => {
              await refresh();
            }, false)
          }
        >
          Atualizar espaços
        </Button>
        <Button disabled={busy} onPress={() => run(logout)}>
          Sair da conta
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
