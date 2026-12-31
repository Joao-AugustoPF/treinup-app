import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { DeletionRequest } from '@/src/features/profile/DeletionRequest';
import { useTenant } from '@/src/context/TenantContext';
import {
  AppText,
  Button,
  Card,
  Field,
  Header,
  Icon,
  Screen,
  useColors,
} from '@/src/ui';

export default function Academies() {
  const router = useRouter();
  const { user, logout, refresh } = useAuth();
  const { select, membership, acceptInvite, inviteRequested, requestInvite } =
    useTenant();
  const c = useColors();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  if (!user) return null;

  async function run(key: string, action: () => Promise<void>, home = false) {
    if (busy) return;
    setBusy(key);
    setError('');
    try {
      await action();
      if (home && membership) router.replace('/');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Tente novamente.');
    } finally {
      setBusy('');
    }
  }
  const back = () => {
    requestInvite(false);
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };
  const invite = (
    <Card style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Icon name="solar:letter-bold-duotone" color={c.primary} />
        <AppText weight="bold" size={17}>
          Usar convite
        </AppText>
      </View>
      <Field
        value={code}
        onChangeText={setCode}
        label="Código do convite"
        placeholder="Cole o código recebido"
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry
        returnKeyType="done"
      />
      <Button
        title="Aceitar convite"
        disabled={!!busy || !code.trim()}
        loading={busy === 'invite'}
        onPress={() => run('invite', () => acceptInvite(code), true)}
      />
    </Card>
  );
  return (
    <Screen>
      <Header title="Meus espaços" onBack={membership ? back : undefined} />
      {!user.vinculos.length && (
        <AppText color={c.sub}>
          Use o convite da academia ou do personal para vincular sua conta de
          aluno.
        </AppText>
      )}
      {inviteRequested && invite}
      {user.vinculos.map((v) => {
        const selected = membership?.academiaId === v.academiaId;
        const id = String(v.academiaId);
        return (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityState={{ selected, disabled: !!busy }}
            disabled={!!busy}
            onPress={() => run(id, () => select(id), true)}
          >
            <Card
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                borderColor: selected ? c.primary : c.line,
              }}
            >
              <Icon
                name={
                  v.tipo === 'personal'
                    ? 'solar:user-id-bold-duotone'
                    : 'solar:dumbbell-large-linear'
                }
                color={c.primary}
                size={25}
              />
              <View style={{ flex: 1 }}>
                <AppText weight="semibold" size={16}>
                  {v.nome}
                </AppText>
                <AppText color={c.sub} size={13}>
                  {v.tipo === 'personal' ? 'Personal trainer' : 'Academia'}
                  {selected ? ' · Atual' : ''}
                </AppText>
              </View>
              <Icon
                name={
                  selected
                    ? 'solar:check-circle-bold'
                    : 'solar:alt-arrow-right-linear'
                }
                color={selected ? c.primary : c.sub}
                size={20}
              />
            </Card>
          </Pressable>
        );
      })}
      {!inviteRequested && invite}
      {!!error && (
        <AppText color={c.danger} accessibilityRole="alert">
          {error}
        </AppText>
      )}
      <Button
        title="Atualizar espaços"
        icon="solar:restart-bold"
        variant="ghost"
        disabled={!!busy}
        loading={busy === 'refresh'}
        onPress={() =>
          run('refresh', async () => {
            if (!(await refresh()))
              throw new Error('Não foi possível consultar seus espaços.');
          })
        }
      />
      {!membership && <DeletionRequest />}
      <Button
        title="Sair da conta"
        variant="secondary"
        disabled={!!busy}
        onPress={() =>
          run('logout', async () => {
            requestInvite(false);
            await logout();
          })
        }
      />
    </Screen>
  );
}
