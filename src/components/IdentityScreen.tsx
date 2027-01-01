import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { LoginError, type StudentCredentials } from '../api/studentLogin';
import { StudentSignIn } from './StudentSignIn';
import { browser, registrationOpen } from '../api/config';
import type { LoginMode } from '../api/session';
import { useAuth } from '../context/AuthContext';
import { useTenant } from '../context/TenantContext';
import { AppText, Brand, Button } from '../ui';

const ink = '#061321';
const white = '#FFFFFF';

function TrainingPhoto({ landscape = false }: { landscape?: boolean }) {
  const { width, height } = useWindowDimensions();
  return (
    <View
      aria-hidden
      pointerEvents="none"
      style={[styles.backdrop, landscape && styles.sidePhoto]}
    >
      <Image
        source={require('@/assets/images/gym.jpg')}
        resizeMode="cover"
        style={[
          styles.photo,
          !landscape && { minHeight: Math.min(width * 1.32, height * 0.78) },
        ]}
      />
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={StyleSheet.absoluteFill}
      >
        <Defs>
          <LinearGradient
            id="shade"
            x1={landscape ? '100%' : '0%'}
            y1="0%"
            x2="0%"
            y2={landscape ? '0%' : '100%'}
          >
            <Stop offset="0%" stopColor={ink} stopOpacity={0.83} />
            <Stop offset="29%" stopColor={ink} stopOpacity={0.04} />
            <Stop offset="48%" stopColor={ink} stopOpacity={0.08} />
            <Stop offset="70%" stopColor={ink} stopOpacity={0.74} />
            <Stop offset="95%" stopColor={ink} />
          </LinearGradient>
          <LinearGradient id="light" x1="100%" y1="0%" x2="50%" y2="62%">
            <Stop offset="0%" stopColor="#0785FF" stopOpacity={0.35} />
            <Stop offset="100%" stopColor="#0785FF" stopOpacity={0} />
          </LinearGradient>
        </Defs>
        <Rect width={100} height={100} fill="url(#light)" />
        <Rect width={100} height={100} fill="url(#shade)" />
      </Svg>
    </View>
  );
}

export function IdentityScreen(props: { register?: boolean }) {
  const register = registrationOpen && props.register;
  const showFields = !browser && !register;
  const { invite } = useLocalSearchParams<{ invite?: string }>();
  const [invited, setInvited] = useState(invite === '1');
  const { login, refresh, error: sessionError } = useAuth();
  const { requestInvite } = useTenant();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const landscape = width >= 660 && width > height;
  const compact = height < 700 || width < 355;
  const gutter = width >= 600 ? width * 0.085 : width < 370 ? 20 : 28;
  const bottomSpace = landscape && !compact ? height * 0.19 : compact ? 8 : 20;
  const column = {
    marginLeft: gutter + insets.left,
    marginRight: gutter + insets.right,
    maxWidth: landscape ? Math.min(410, width * 0.38) : 480,
  };
  const [busy, setBusy] = useState<LoginMode | 'invite' | null>(null);
  const active = useRef(false);
  const [error, setError] = useState('');
  async function enter(
    mode: LoginMode | 'invite',
    credentials?: StudentCredentials,
  ) {
    if (!browser && (mode === 'login' || mode === 'invite') && register) {
      router.replace(mode === 'invite' ? '/login?invite=1' : '/login');
      return;
    }
    if (active.current) return;
    active.current = true;
    setBusy(mode);
    setError('');
    requestInvite(mode === 'invite');
    try {
      if (!(await login(mode === 'invite' ? 'login' : mode, credentials)))
        requestInvite(false);
    } catch (reason) {
      requestInvite(false);
      setError(
        reason instanceof LoginError
          ? reason.message
          : 'Não foi possível entrar. Confira sua conexão e tente novamente.',
      );
    } finally {
      active.current = false;
      setBusy(null);
    }
  }
  const first = register ? 'register' : 'login';
  const second = register ? 'login' : 'register';
  const titleSize = compact ? 36 : 44;
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="never"
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="light" />
      {landscape && <TrainingPhoto landscape />}
      <View style={styles.hero}>
        {!landscape && <TrainingPhoto />}
        <View
          style={[
            column,
            styles.intro,
            { paddingTop: insets.top + (compact ? 14 : 24) },
          ]}
        >
          <Brand large inverse />
          <View style={{ marginTop: landscape ? 38 : compact ? 58 : 110 }}>
            <View style={styles.eyebrow}>
              <View style={styles.dash} />
              <AppText
                color="#8FD3FF"
                weight="bold"
                size={11}
                style={styles.label}
              >
                ÁREA DO ALUNO
              </AppText>
            </View>
            <AppText
              accessibilityRole="header"
              color={white}
              weight="extra"
              size={titleSize}
              style={{ letterSpacing: -1.6, lineHeight: titleSize + 4 }}
            >
              {register
                ? 'Crie sua conta'
                : showFields && invited
                  ? 'Use seu convite'
                  : 'Seu treino\ncomeça aqui'}
              <AppText
                color="#2FABFF"
                weight="extra"
                size={titleSize}
                style={{ lineHeight: titleSize + 4 }}
              >
                .
              </AppText>
            </AppText>
          </View>
        </View>
      </View>
      <View
        style={[
          column,
          styles.actions,
          {
            paddingTop: compact ? 18 : 28,
            paddingBottom: insets.bottom + bottomSpace,
          },
        ]}
      >
        {!!(error || sessionError) && (
          <View style={styles.notice}>
            <AppText
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              color="#FFD7D8"
            >
              {error || sessionError}
            </AppText>
            {sessionError && (
              <Button
                title="Tentar reconectar"
                foreground={white}
                variant="ghost"
                disabled={!!busy}
                onPress={refresh}
              />
            )}
          </View>
        )}
        {showFields ? (
          <StudentSignIn
            invited={invited}
            busy={!!busy}
            loading={busy === 'login' || busy === 'invite'}
            onSubmit={(credentials) =>
              enter(invited ? 'invite' : 'login', credentials)
            }
          />
        ) : (
          <Button
            title={register ? 'Criar conta' : 'Entrar'}
            onPress={() => enter(first)}
            icon="solar:arrow-right-linear"
            loading={busy === first}
            disabled={!!busy}
            style={[styles.action, styles.primary]}
          />
        )}
        {registrationOpen ? (
          <Button
            title={register ? 'Entrar' : 'Criar conta'}
            variant="secondary"
            foreground={white}
            onPress={() => enter(second)}
            loading={busy === second}
            disabled={!!busy}
            style={[styles.action, styles.secondary]}
          />
        ) : !showFields || invited ? (
          <AppText color="#CED9E6" size={14} style={styles.pilot}>
            {invited
              ? 'Digite o código após entrar.'
              : 'Use a conta vinculada à sua academia ou ao seu personal.'}
          </AppText>
        ) : null}
        <View style={styles.links}>
          <Button
            title={showFields && invited ? 'Voltar ao login' : 'Usar convite'}
            accessibilityHint={
              showFields && invited
                ? undefined
                : 'Entre para usar o convite da academia ou do personal.'
            }
            variant="ghost"
            icon="solar:letter-bold-duotone"
            foreground="#8FD3FF"
            disabled={!!busy}
            loading={!showFields && busy === 'invite'}
            onPress={() => {
              if (showFields) {
                setInvited(!invited);
                setError('');
              } else void enter('invite');
            }}
          />
          {!registrationOpen &&
            [
              { title: 'Ajuda', path: 'suporte' },
              { title: 'Privacidade', path: 'privacy-policy' },
            ].map(({ title, path }) => (
              <Button
                key={path}
                title={title}
                accessibilityHint="Abre uma página do TreinOPP no navegador."
                variant="ghost"
                foreground="#CED9E6"
                disabled={!!busy}
                onPress={() =>
                  void Linking.openURL(
                    'https://painel.treinopp.com/' + path + '/',
                  ).catch(() => setError('Não foi possível abrir a página.'))
                }
              />
            ))}
          {registrationOpen && (
            <Button
              title="Esqueci minha senha"
              variant="ghost"
              foreground="#CED9E6"
              disabled={!!busy}
              loading={busy === 'recover'}
              onPress={() => enter('recover')}
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: ink },
  content: { flexGrow: 1 },
  hero: { flexGrow: 1 },
  intro: {
    flexGrow: 1,
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  backdrop: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  sidePhoto: { left: '35%' },
  photo: { position: 'absolute', top: 0, width: '100%', height: '100%' },
  eyebrow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  dash: { width: 26, height: 3, borderRadius: 2, backgroundColor: '#26A9FF' },
  label: { letterSpacing: 1.7, flexShrink: 1 },
  actions: { gap: 12 },
  action: { minHeight: 56, borderRadius: 16 },
  primary: { backgroundColor: '#0966DE', flexDirection: 'row-reverse' },
  secondary: { borderColor: '#405369', backgroundColor: '#142538' },
  pilot: { textAlign: 'center' },
  links: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingTop: 6,
    columnGap: 5,
  },
  notice: {
    backgroundColor: '#412334',
    padding: 14,
    borderRadius: 14,
    gap: 6,
  },
});
