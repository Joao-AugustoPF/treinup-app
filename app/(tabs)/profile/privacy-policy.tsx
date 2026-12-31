import { useRouter } from 'expo-router';
import { AppText, Card, Header, Screen, useColors } from '@/src/ui';
import { policy } from '@/src/features/profile/policy';

export default function PrivacyPolicy() {
  const router = useRouter();
  const c = useColors();
  return (
    <Screen>
      <Header title="Política de privacidade" onBack={() => router.back()} />
      <AppText color={c.sub}>
        Texto atualizado em 30 de dezembro de 2026.
      </AppText>
      {policy.map((section) => (
        <Card key={section.title}>
          <AppText weight="bold" size={18}>
            {section.title}
          </AppText>
          {section.paragraphs.map((paragraph) => (
            <AppText key={paragraph} color={c.sub}>
              {paragraph}
            </AppText>
          ))}
        </Card>
      ))}
    </Screen>
  );
}
