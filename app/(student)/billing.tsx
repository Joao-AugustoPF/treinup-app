import { useRouter } from 'expo-router';
import { Billing } from '@/src/components/Billing';
import { Header, Screen } from '@/src/ui';

export default function BillingScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Mensalidades" onBack={() => router.back()} />
      <Billing />
    </Screen>
  );
}
