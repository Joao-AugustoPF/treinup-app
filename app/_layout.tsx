import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { dark, inter } from '@/constants/theme';
import { AuthProvider, useAuth } from '@/src/context/AuthContext';
import { TenantProvider, useTenant } from '@/src/context/TenantContext';
import { ProfileProvider } from '@/src/context/ProfileContext';
import { NotificationsProvider } from '@/src/context/NotificationContext';
import { StudentProvider } from '@/src/context/StudentContext';
import { useColors } from '@/src/ui';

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
      style={{ flex: 1, justifyContent: 'center', backgroundColor: 'white' }}
    >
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
  const { user } = useAuth();
  const { membership, inviteRequested } = useTenant();
  const c = useColors();
  return (
    <>
      <StatusBar style={c === dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: c.bg },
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
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Screen name="auth/callback" />
        <Stack.Screen name="api/auth/callback" />
        <Stack.Screen name="auth/logout" />
        <Stack.Screen name="auth/jwt/sign-in" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </>
  );
}
