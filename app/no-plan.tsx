import { Billing } from '@/src/components/Billing';
import { useAuth } from '@/src/context/AuthContext';
import { usePlan } from '@/src/context/PlanContext';
import { Redirect, useRouter } from 'expo-router';
import { useTheme } from '@/src/context/ThemeContext';
import {
  ArrowLeft,
  Lock,
  MessageCircle,
  Phone,
  RefreshCw,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function NoPlanScreen() {
  const { user, logout } = useAuth();
  const { academyInfo, loading, checkPlanStatus, hasActivePlan, error } =
    usePlan();

  const { paperTheme } = useTheme();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const handleCall = () => {
    if (academyInfo?.phone) {
      Linking.openURL(`tel:${academyInfo.phone}`);
    } else {
      Alert.alert('Erro', 'Telefone de contato não disponível');
    }
  };

  const handleWhatsApp = async () => {
    const phone = academyInfo?.phone?.replace(/\D/g, '');
    if (!phone) return;
    const message = encodeURIComponent(
      'Olá! Gostaria de informações sobre os planos disponíveis.',
    );
    try {
      await Linking.openURL(
        'https://wa.me/' +
          (phone.length > 11 ? phone : '55' + phone) +
          '?text=' +
          message,
      );
    } catch {
      Alert.alert('Não foi possível abrir o WhatsApp.');
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      if (await checkPlanStatus()) router.replace('/profile');
    } finally {
      setRefreshing(false);
    }
  };
  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      Alert.alert('Sessão encerrada', 'Confira também a saída no navegador.');
    }
    router.replace('/');
  };

  if (!user) return <Redirect href="/" />;
  if (hasActivePlan) return <Redirect href="/profile" />;
  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: paperTheme.colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={paperTheme.colors.primary} />
        <Text
          style={[
            styles.loadingText,
            { color: paperTheme.colors.onBackground },
          ]}
        >
          Verificando seu plano...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: paperTheme.colors.background },
      ]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={handleLogout} style={styles.backButton}>
          <ArrowLeft size={24} color={paperTheme.colors.onBackground} />
        </TouchableOpacity>
        <Text
          style={[
            styles.headerTitle,
            { color: paperTheme.colors.onBackground },
          ]}
        >
          Acesso Restrito
        </Text>
      </View>

      <View style={styles.iconContainer}>
        <View
          style={[
            styles.iconBackground,
            { backgroundColor: paperTheme.colors.surfaceVariant },
          ]}
        >
          <Lock size={80} color={paperTheme.colors.primary} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: paperTheme.colors.onBackground }]}>
          {error ? 'Consulta indisponível' : 'Plano necessário'}
        </Text>

        <Text
          style={[
            styles.message,
            { color: paperTheme.colors.onSurfaceVariant },
          ]}
        >
          {error || 'Para acessar as aulas, você precisa ter um plano ativo.'}
        </Text>

        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => router.push('/academias')}
        >
          <Text
            style={{ color: paperTheme.colors.primary, paddingVertical: 16 }}
          >
            Trocar de espaço ou usar convite
          </Text>
        </TouchableOpacity>
        <Billing />
        {academyInfo && (
          <View
            style={[
              styles.academyInfo,
              { backgroundColor: paperTheme.colors.surface },
            ]}
          >
            <Text
              style={[
                styles.academyName,
                { color: paperTheme.colors.onSurface },
              ]}
            >
              {academyInfo.name}
            </Text>
            {academyInfo.phone && (
              <Text
                style={[
                  styles.academyPhone,
                  { color: paperTheme.colors.onSurfaceVariant },
                ]}
              >
                {academyInfo.phone}
              </Text>
            )}
          </View>
        )}

        <Text
          style={[
            styles.contactMessage,
            { color: paperTheme.colors.onSurfaceVariant },
          ]}
        >
          Entre em contato conosco para conhecer nossos planos e ativar seu
          acesso.
        </Text>

        <View style={styles.contactButtons}>
          {academyInfo?.phone && (
            <>
              <TouchableOpacity
                style={[
                  styles.contactButton,
                  { backgroundColor: paperTheme.colors.primary },
                ]}
                onPress={handleCall}
              >
                <Phone size={24} color="#fff" />
                <Text style={styles.contactButtonText}>Ligar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.contactButton, { backgroundColor: '#25D366' }]}
                onPress={handleWhatsApp}
              >
                <MessageCircle size={24} color="#fff" />
                <Text style={styles.contactButtonText}>WhatsApp</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <TouchableOpacity
          style={[
            styles.refreshButton,
            { backgroundColor: paperTheme.colors.surfaceVariant },
          ]}
          onPress={handleRefresh}
          disabled={refreshing}
        >
          {refreshing ? (
            <ActivityIndicator
              size="small"
              color={paperTheme.colors.onSurfaceVariant}
            />
          ) : (
            <RefreshCw size={20} color={paperTheme.colors.onSurfaceVariant} />
          )}
          <Text
            style={[
              styles.refreshButtonText,
              { color: paperTheme.colors.onSurfaceVariant },
            ]}
          >
            {refreshing ? 'Verificando...' : 'Verificar Novamente'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  iconBackground: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  academyInfo: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    alignItems: 'center',
    minWidth: 280,
  },
  academyName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  academyPhone: {
    fontSize: 16,
  },
  contactMessage: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  refreshButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
});
