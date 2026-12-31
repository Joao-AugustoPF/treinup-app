import { useRouter } from 'expo-router';
import { Alert, Image, Platform, View } from 'react-native';
import { useState } from 'react';
import { useAuth } from '@/src/context/AuthContext';
import { useTenant } from '@/src/context/TenantContext';
import { useProfile } from '@/src/context/ProfileContext';
import { useNotifications } from '@/src/context/NotificationContext';
import {
  AppText,
  Button,
  Card,
  Header,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { ProfileRow } from '@/src/features/profile/rows';
import { phone, cep } from '@/src/features/profile/format';

export default function ProfileScreen() {
  const router = useRouter();
  const c = useColors();
  const { profile, loading, error, refreshProfile } = useProfile();
  const { membership } = useTenant();
  const { unreadCount } = useNotifications();
  const { logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  function confirmExit() {
    const question = 'Sair da sua conta?';
    if (Platform.OS === 'web') {
      if (globalThis.confirm(question)) void exit();
      return;
    }
    Alert.alert(question, undefined, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => void exit() },
    ]);
  }

  async function exit() {
    if (busy) return;
    setBusy(true);
    setFailure('');
    try {
      await logout();
      router.replace('/login');
    } catch {
      setFailure('Não foi possível sair. Tente novamente.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <Screen>
      <Header title="Perfil" />
      {loading ? (
        <State title="Carregando perfil" loading />
      ) : error || !profile ? (
        <State
          title="Perfil indisponível"
          message={error ?? undefined}
          onRetry={() => void refreshProfile()}
        />
      ) : (
        <>
          <Card>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}
            >
              {profile.photoURL ? (
                <Image
                  source={{ uri: profile.photoURL }}
                  style={{ width: 68, height: 68, borderRadius: 34 }}
                />
              ) : (
                <View
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 34,
                    backgroundColor: c.soft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AppText weight="bold" size={24} color={c.primary}>
                    {profile.displayName.slice(0, 1).toUpperCase()}
                  </AppText>
                </View>
              )}
              <View style={{ flex: 1, gap: 3 }}>
                <AppText weight="bold" size={22}>
                  {profile.displayName}
                </AppText>
                <AppText size={14} color={c.sub}>
                  {profile.email}
                </AppText>
              </View>
            </View>
            {profile.photoUnavailable && (
              <Button
                title="Recarregar foto"
                variant="ghost"
                onPress={() => void refreshProfile()}
              />
            )}
            <Button
              title="Editar perfil"
              icon="solar:pen-bold"
              variant="secondary"
              onPress={() => router.push('/profile/edit')}
              style={{ marginTop: 14 }}
            />
          </Card>
          <Card style={{ gap: 14 }}>
            <AppText weight="bold" size={18}>
              Dados pessoais
            </AppText>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              <View style={{ gap: 3, flexGrow: 1 }}>
                <AppText size={13} color={c.sub}>
                  Telefone
                </AppText>
                <AppText weight="medium">
                  {profile.phoneNumber
                    ? phone(profile.phoneNumber)
                    : 'Não informado'}
                </AppText>
              </View>
              <View style={{ gap: 3, flexGrow: 1 }}>
                <AppText size={13} color={c.sub}>
                  Nascimento
                </AppText>
                <AppText weight="medium">
                  {profile.birthDate || 'Não informado'}
                </AppText>
              </View>
            </View>
            <View style={{ gap: 3 }}>
              <AppText size={13} color={c.sub}>
                Endereço
              </AppText>
              <AppText weight="medium">
                {[
                  profile.addressStreet,
                  profile.addressNumber,
                  profile.addressComplement,
                  profile.district,
                  profile.addressCity,
                  profile.addressState,
                  profile.addressZip && cep(profile.addressZip),
                ]
                  .filter(Boolean)
                  .join(', ') || 'Não informado'}
              </AppText>
            </View>
          </Card>
          <Card>
            <AppText weight="bold" size={18}>
              Seu espaço
            </AppText>
            <ProfileRow
              icon="solar:map-point-bold-duotone"
              title="Trocar de espaço"
              subtitle={membership?.nome}
              onPress={() => router.push('/academias')}
            />
            <ProfileRow
              icon="solar:clipboard-check-bold-duotone"
              title="Triagem de treino"
              onPress={() => router.push('/screening')}
            />
            <ProfileRow
              icon="solar:dollar-minimalistic-bold"
              title="Mensalidades"
              subtitle="Pagamentos e recorrência"
              onPress={() => router.push('/billing')}
            />
          </Card>
          <Card>
            <AppText weight="bold" size={18}>
              Preferências
            </AppText>
            <ProfileRow
              icon="solar:bell-bing-bold-duotone"
              title="Notificações"
              subtitle={
                unreadCount ? unreadCount + ' não lidas' : 'Tudo em dia'
              }
              onPress={() => router.push('/notifications')}
            />
            <ProfileRow
              icon="solar:settings-bold-duotone"
              title="Configurações"
              onPress={() => router.push('/profile/settings')}
            />
            <ProfileRow
              icon="solar:shield-user-bold-duotone"
              title="Privacidade"
              onPress={() => router.push('/profile/privacy')}
            />
          </Card>
        </>
      )}
      {failure ? <AppText color={c.danger}>{failure}</AppText> : null}
      <Button
        title="Sair da conta"
        icon="solar:quit-full-screen-square-outline"
        variant="ghost"
        loading={busy}
        onPress={confirmExit}
      />
    </Screen>
  );
}
