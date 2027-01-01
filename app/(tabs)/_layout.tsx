import { useNotifications } from '@/src/context/NotificationContext';
import { unreadLabel } from '@/src/services/inboxPage';
import { Tabs } from 'expo-router';
import { useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useProfile } from '@/src/context/ProfileContext';
import { AppText, font, Icon, useColors } from '@/src/ui';

export default function StudentTabs() {
  const c = useColors();
  const { profile } = useProfile();
  const { interactions } = useNotifications();
  const activityBadge =
    profile?.preferences.showNotificationIcon !== false && interactions
      ? unreadLabel(interactions.length)
      : undefined;
  const privacy = profile?.privacy;
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const compact = width - insets.left - insets.right < 480;
  const tab = (title: string, name: string, visible = true, weight = 1) => ({
    tabBarItemStyle: { flex: compact ? weight : 1 },
    title,
    ...(visible ? {} : { href: null }),
    tabBarIcon: ({ focused }: { focused: boolean }) => (
      <Icon name={name} size={24} color={focused ? c.primary : c.sub} />
    ),
  });
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: c.bg },
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.sub,
        tabBarLabel: ({ color, children }) => (
          <View style={{ alignSelf: 'stretch', marginHorizontal: -4 }}>
            <AppText
              size={11}
              weight="medium"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.9}
              maxFontSizeMultiplier={1.2}
              style={{ color, textAlign: 'center', lineHeight: 17 }}
            >
              {children}
            </AppText>
          </View>
        ),
        tabBarLabelPosition: 'below-icon',
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: c.surface,
          borderTopColor: c.line,
          height: 69 + insets.bottom,
          paddingTop: 8,
          paddingBottom: 10 + insets.bottom,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={tab('Início', 'solar:home-angle-bold-duotone')}
      />
      <Tabs.Screen
        name="workouts"
        options={tab(
          'Treinos',
          'solar:dumbbell-large-linear',
          privacy?.showWorkouts,
        )}
      />
      <Tabs.Screen
        name="community"
        options={{
          ...tab(
            'Comunidade',
            'solar:users-group-rounded-bold-duotone',
            true,
            1.55,
          ),
          tabBarAccessibilityLabel: activityBadge
            ? 'Comunidade, ' +
              activityBadge +
              (activityBadge === '1'
                ? ' interação não lida'
                : ' interações não lidas')
            : 'Comunidade',
          tabBarBadge: activityBadge,
          tabBarBadgeStyle: {
            backgroundColor: '#195EC3',
            color: '#fff',
            fontFamily: font.bold,
            fontSize: 11,
          },
        }}
      />
      <Tabs.Screen
        name="classes"
        options={tab(
          'Agenda',
          'solar:calendar-bold-duotone',
          !privacy || privacy.showClasses || privacy.showEvaluation,
        )}
      />
      <Tabs.Screen
        name="progress"
        options={tab(
          'Progresso',
          'solar:chart-2-bold-duotone',
          privacy?.showProgress,
          1.25,
        )}
      />
      <Tabs.Screen
        name="profile"
        options={tab('Perfil', 'solar:user-circle-bold-duotone')}
      />
    </Tabs>
  );
}
