import { useNotifications } from '@/src/context/NotificationContext';
import { unreadLabel } from '@/src/services/inboxPage';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useProfile } from '@/src/context/ProfileContext';
import { font, Icon, useColors } from '@/src/ui';

export default function StudentTabs() {
  const c = useColors();
  const { profile } = useProfile();
  const { unreadCount } = useNotifications();
  const privacy = profile?.privacy;
  const insets = useSafeAreaInsets();
  const tab = (title: string, name: string, visible = true) => ({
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
        tabBarLabelStyle: {
          fontFamily: font.medium,
          fontSize: 11,
          lineHeight: 17,
        },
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
        )}
      />
      <Tabs.Screen
        name="profile"
        options={{
          ...tab('Perfil', 'solar:user-circle-bold-duotone'),
          tabBarBadge:
            profile?.preferences.showNotificationIcon !== false
              ? unreadLabel(unreadCount)
              : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#195EC3',
            color: '#fff',
            fontFamily: font.bold,
            fontSize: 11,
          },
        }}
      />
    </Tabs>
  );
}
