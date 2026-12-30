import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { StatusBar, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, IconButton, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

export function IdentityScreen({ register = false }: { register?: boolean }) {
  const { user, login, error: sessionError } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  if (user) return <Redirect href="/" />;

  async function enter() {
    setLoading(true);
    setError('');
    try {
      await login(register);
    } catch {
      setError(
        'Não foi possível abrir sua conta. Confira a conexão e tente novamente.',
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FF1493', '#C71585', '#800080']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            <View style={styles.header}>
              <IconButton
                icon="arrow-left"
                accessibilityLabel="Voltar"
                iconColor="white"
                size={24}
                onPress={() => router.replace('/')}
                style={styles.backButton}
              />
              <Text variant="headlineLarge" style={styles.title}>
                {register ? 'Crie sua conta' : 'Bem-vindo,'}
              </Text>
              <Text variant="headlineSmall" style={styles.subtitle}>
                {register ? 'Seu treino começa aqui.' : 'Vamos ficar em forma!'}
              </Text>
            </View>
            <View style={styles.form}>
              <Text variant="bodyLarge" style={styles.subtitle}>
                {register
                  ? 'Confirme seu e-mail no navegador. Depois, use o convite da academia ou do personal para acessar suas aulas.'
                  : 'Continue no navegador para entrar. Se esqueceu a senha, use a opção de recuperação na tela de login.'}
              </Text>
              {!!(sessionError || error) && (
                <Text accessibilityRole="alert" style={styles.error}>
                  {sessionError || error}
                </Text>
              )}
              <Button
                mode="contained"
                onPress={enter}
                loading={loading}
                disabled={loading}
                style={styles.loginButton}
                labelStyle={styles.loginButtonText}
                buttonColor="white"
              >
                {register ? 'Cadastrar' : 'Entrar'}
              </Button>
            </View>
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                {register ? 'Já tem uma conta? ' : 'Não tem uma conta? '}
              </Text>
              <TouchableOpacity
                accessibilityRole="link"
                onPress={() =>
                  router.replace(register ? '/login' : '/register')
                }
              >
                <Text style={styles.signUpText}>
                  {register ? 'Entrar' : 'Cadastrar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
    paddingTop: StatusBar.currentHeight || 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 30,
  },
  backButton: {
    marginLeft: -8,
    marginBottom: 8,
  },
  title: {
    color: 'white',
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'white',
  },
  form: {
    marginBottom: 20,
  },
  error: {
    color: '#FFCDD2',
    marginBottom: 8,
  },
  loginButton: {
    backgroundColor: 'white',
    borderRadius: 30,
    paddingVertical: 4,
    marginTop: 12,
  },
  loginButtonText: {
    color: '#FF1493',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    color: 'white',
  },
  signUpText: {
    color: 'white',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
