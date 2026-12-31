import { Redirect } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { useTenant } from '@/src/context/TenantContext';

export function SessionRedirect() {
  const { user } = useAuth();
  const { membership, inviteRequested } = useTenant();

  if (!user) return <Redirect href="/login" />;
  if (!membership || inviteRequested) return <Redirect href="/academias" />;
  return <Redirect href="/" />;
}
