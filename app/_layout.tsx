import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Alert, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { inter, light } from '@/constants/theme';
import { AuthProvider, useAuth } from '@/src/context/AuthContext';
import { TenantProvider, useTenant } from '@/src/context/TenantContext';
import { ProfileProvider } from '@/src/context/ProfileContext';
import { NotificationsProvider } from '@/src/context/NotificationContext';
import { StudentProvider } from '@/src/context/StudentContext';
import { Button, Screen, State, useColors } from '@/src/ui';

export default function RootLayout() {
  const [loaded, error] = useFonts(inter);
  if (error) throw error;
  return (
    <SafeAreaProvider>
      {loaded ? (
        <AuthProvider>
          <TenantProvider>
            <Session />
          </TenantProvider>
        </AuthProvider>
      ) : (
        <Pending />
      )}
    </SafeAreaProvider>
  );
}

function Pending() {
  return (
    <View
      style={{ flex: 1, justifyContent: 'center', backgroundColor: light.bg }}
    >
      <StatusBar style={light.statusBarStyle} />
      <ActivityIndicator
        accessibilityLabel="Abrindo TreinOPP"
        color="#195EC3"
        size="large"
      />
    </View>
  );
}

function Session() {
  const { user } = useAuth();
  const { isLoading, membership } = useTenant();
  if (isLoading) return <Pending />;
  // Ao trocar de conta ou vínculo, descartar toda a árvore que contém dados do aluno anterior.
  const key = [user?.id, membership?.academiaId, membership?.alunoId].join('/');
  return (
    <ProfileProvider key={key}>
      <StudentProvider>
        <NotificationsProvider>
          <Navigation />
        </NotificationsProvider>
      </StudentProvider>
    </ProfileProvider>
  );
}

function Navigation() {
  const { user, error, logout, refresh } = useAuth();
  const { membership, inviteRequested } = useTenant();
  const c = useColors();
  if (!user && error) {
    return (
      <Screen style={{ justifyContent: 'center' }}>
        <StatusBar style={c.statusBarStyle} />
        <State
          title="Vamos reconectar?"
          message={error}
          onRetry={() => void refresh()}
        />
        <Button
          variant="ghost"
          title="Sair da conta"
          onPress={() =>
            Alert.alert('Sair da conta?', 'Você precisará entrar novamente.', [
              { text: 'Cancelar', style: 'cancel' },
              {
                text: 'Sair',
                style: 'destructive',
                onPress: () =>
                  void logout().catch(() =>
                    Alert.alert(
                      'Não foi possível confirmar a saída no servidor.',
                    ),
                  ),
              },
            ])
          }
        />
      </Screen>
    );
  }
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: c.bg },
        statusBarStyle: c.statusBarStyle,
      }}
    >
      <Stack.Protected guard={!!membership && !inviteRequested}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(student)" />
      </Stack.Protected>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="academias" />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" options={{ statusBarStyle: 'light' }} />
      </Stack.Protected>
      <Stack.Screen name="auth/callback" />
      <Stack.Screen name="api/auth/callback" />
      <Stack.Screen name="auth/logout" />
      <Stack.Screen name="auth/jwt/sign-in" />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
