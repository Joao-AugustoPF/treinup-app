import { useNotifications } from '@/src/context/NotificationContext';
import { useTheme } from '@/src/context/ThemeContext';
import { useProfile } from '@/src/context/ProfileContext';
import { useAudioPlayer } from 'expo-audio';
import { useRouter } from 'expo-router';
import { Bell } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function NotificationsButton() {
  const { unreadCount, notifications, loading } = useNotifications();
  const { paperTheme } = useTheme();
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const { profile } = useProfile();
  const showIcon = profile?.preferences.showNotificationIcon ?? true;
  const positionAnim = useRef(new Animated.Value(-8)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const previous = useRef<string | null>(null);

  // Initialize audio player with notification sound
  const player = useAudioPlayer(require('@/assets/sounds/notification.mp3'));

  // Colors based on theme
  const buttonBg = paperTheme.colors.primary;
  const shadowColor = paperTheme.colors.primary;
  const badgeBg = paperTheme.colors.error;
  const textColor = paperTheme.colors.onPrimary;

  const latest = notifications[0]?.id;
  useEffect(() => {
    if (loading) return;
    const last = previous.current;
    previous.current = latest ?? '';
    if (
      last === null ||
      !profile?.preferences.notifications ||
      !latest ||
      !unreadCount ||
      Number(latest) <= Number(last)
    )
      return;
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    if (Platform.OS !== 'web') {
      player
        .seekTo(0)
        .then(() => player.play())
        .catch(() => {
          // A vibração visual ainda indica a chegada do aviso se o áudio estiver indisponível.
          if (__DEV__)
            console.warn('Não foi possível reproduzir o som do aviso.');
        });
    }
  }, [
    latest,
    loading,
    unreadCount,
    player,
    shakeAnim,
    profile?.preferences.notifications,
  ]);

  const toggleExpand = () => {
    if (expanded) {
      router.push('/notifications');
      setTimeout(() => {
        Animated.timing(positionAnim, {
          toValue: -8,
          duration: 300,
          useNativeDriver: false,
        }).start(() => setExpanded(false));
      }, 300);
    } else {
      setExpanded(true);
      Animated.timing(positionAnim, {
        toValue: 20,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  if (!showIcon) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          right: positionAnim,
        },
      ]}
    >
      <Animated.View
        style={{
          transform: [{ translateX: shakeAnim }],
        }}
      >
        <TouchableOpacity
          style={[styles.button, { backgroundColor: buttonBg, shadowColor }]}
          accessibilityRole="button"
          accessibilityLabel="Notificações"
          onPress={toggleExpand}
        >
          <Bell size={24} color={textColor} />
          {unreadCount > 0 && (
            <View style={[styles.badge, { backgroundColor: badgeBg }]}>
              <Text style={[styles.badgeText, { color: textColor }]}>
                {unreadCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 100 : 80,
    zIndex: 1000,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  badge: {
    position: 'absolute',
    top: -4,
    left: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
});
