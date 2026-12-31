import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Switch, View } from 'react-native';
import * as Browser from 'expo-web-browser';
import { issuer } from '@/src/api/config';
import { DeletionRequest } from '@/src/features/profile/DeletionRequest';
import { useProfile } from '@/src/context/ProfileContext';
import {
  AppText,
  Button,
  Card,
  Header,
  Screen,
  State,
  useColors,
} from '@/src/ui';

export default function Privacy() {
  const router = useRouter();
  const c = useColors();
  const { profile, loading, error, refreshProfile, updateProfile } =
    useProfile();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  async function toggle(value: boolean) {
    if (busy) return;
    setBusy(true);
    setFailure('');
    try {
      await updateProfile({ privacidade: { publicProfile: value } });
    } catch {
      setFailure('Não foi possível salvar a privacidade.');
    } finally {
      setBusy(false);
    }
  }
  async function account() {
    if (busy) return;
    setBusy(true);
    setFailure('');
    try {
      await Browser.openBrowserAsync(
        issuer + '/account/#/account-security/signing-in',
      );
    } catch {
      setFailure('Não foi possível abrir a área da conta.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <Screen>
      <Header title="Privacidade" onBack={() => router.back()} />
      {loading || error || !profile ? (
        <State
          title={loading ? 'Carregando' : 'Privacidade indisponível'}
          loading={loading}
          message={error ?? undefined}
          onRetry={() => void refreshProfile()}
        />
      ) : (
        <Card>
          <AppText weight="bold" size={18}>
            Visibilidade neste espaço
          </AppText>
          <AppText color={c.sub} size={14}>
            Um perfil privado restringe suas publicações na comunidade. Seus
            dados de saúde e avaliações não são publicados por este controle.
          </AppText>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: 6,
            }}
          >
            <AppText>Perfil na comunidade</AppText>
            <Switch
              accessibilityLabel="Perfil na comunidade"
              trackColor={{ true: c.primary, false: c.line }}
              thumbColor="#ffffff"
              disabled={busy}
              value={profile.privacy.publicProfile}
              onValueChange={(v) => void toggle(v)}
            />
          </View>
        </Card>
      )}
      <Card>
        <AppText weight="bold" size={18}>
          Conta e segurança
        </AppText>
        <Button
          title="Gerenciar senha e segurança"
          variant="secondary"
          disabled={busy}
          onPress={() => void account()}
        />
        <Button
          title="Política de privacidade"
          variant="ghost"
          onPress={() => router.push('/profile/privacy-policy')}
        />
        <DeletionRequest />
      </Card>
      {!!failure && (
        <AppText color={c.danger} accessibilityRole="alert">
          {failure}
        </AppText>
      )}
    </Screen>
  );
}
