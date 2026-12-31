import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Switch, View } from 'react-native';
import { useProfile } from '@/src/context/ProfileContext';
import { useNotifications } from '@/src/context/NotificationContext';
import type { Api } from '@/src/api/types';
import { AppText, Card, Header, Screen, State, useColors } from '@/src/ui';

const preferences = [
  [
    'notifications',
    'Notificações no celular',
    'Receber avisos com a permissão do aparelho.',
  ],
  [
    'emailUpdates',
    'Atualizações por e-mail',
    'Preferência de novidades para este espaço.',
  ],
  ['darkMode', 'Tema escuro', 'Alterar a aparência do aplicativo.'],
  [
    'showNotificationIcon',
    'Sino no início',
    'Mostrar o acesso rápido aos avisos.',
  ],
] as const satisfies readonly (readonly [
  keyof Api['PreferenciasPerfil'],
  string,
  string,
])[];
const modules = [
  ['showWorkouts', 'Treinos'],
  ['showClasses', 'Agenda'],
  ['showProgress', 'Progresso'],
  ['showEvaluation', 'Avaliações'],
] as const satisfies readonly (readonly [
  keyof Api['PrivacidadePerfil'],
  string,
])[];

export default function Settings() {
  const router = useRouter();
  const c = useColors();
  const { profile, loading, error, refreshProfile, updateProfile } =
    useProfile();
  const { pushError } = useNotifications();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  async function save(patch: Parameters<typeof updateProfile>[0]) {
    if (busy) return;
    setBusy(true);
    setFailure('');
    try {
      await updateProfile(patch);
    } catch {
      setFailure('Não foi possível salvar a preferência.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <Screen>
      <Header title="Configurações" onBack={() => router.back()} />
      {loading || error || !profile ? (
        <State
          title={loading ? 'Carregando' : 'Preferências indisponíveis'}
          loading={loading}
          message={error ?? undefined}
          onRetry={() => void refreshProfile()}
        />
      ) : (
        <>
          <Card>
            <AppText weight="bold" size={18}>
              Aplicativo
            </AppText>
            {profile.preferences.notifications && pushError && (
              <AppText color={c.danger} accessibilityRole="alert">
                {pushError}
              </AppText>
            )}
            {preferences.map(([key, label, subtitle]) => (
              <View
                key={key}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingVertical: 8,
                }}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <AppText weight="semibold">{label}</AppText>
                  <AppText size={13} color={c.sub}>
                    {subtitle}
                  </AppText>
                </View>
                <Switch
                  accessibilityLabel={label}
                  trackColor={{ true: c.primary, false: c.line }}
                  thumbColor="#ffffff"
                  disabled={busy}
                  value={profile.preferences[key]}
                  onValueChange={(value) =>
                    void save({ preferencias: { [key]: value } })
                  }
                />
              </View>
            ))}
          </Card>
          <Card>
            <AppText weight="bold" size={18}>
              Seções do aplicativo
            </AppText>
            <AppText size={13} color={c.sub}>
              Escolha o que aparece na navegação.
            </AppText>
            {modules.map(([key, label]) => (
              <View
                key={key}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: 8,
                }}
              >
                <AppText weight="medium">{label}</AppText>
                <Switch
                  accessibilityLabel={label}
                  trackColor={{ true: c.primary, false: c.line }}
                  thumbColor="#ffffff"
                  disabled={busy}
                  value={profile.privacy[key]}
                  onValueChange={(value) =>
                    void save({ privacidade: { [key]: value } })
                  }
                />
              </View>
            ))}
          </Card>
        </>
      )}
      {!!failure && (
        <AppText color={c.danger} accessibilityRole="alert">
          {failure}
        </AppText>
      )}
    </Screen>
  );
}
