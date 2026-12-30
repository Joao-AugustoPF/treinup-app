import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export type PushNotificationToken = {
  expoToken: string;
};

class PushNotificationService {
  constructor() {
    if (Platform.OS !== 'web') this.setupNotificationHandler();
  }

  private setupNotificationHandler() {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
      }),
    });
  }

  async registerForPushNotifications(): Promise<PushNotificationToken | null> {
    if (Platform.OS === 'web' || !Device.isDevice) return null;
    if (Platform.OS === 'android') await this.setupAndroidChannel();
    const permission = await Notifications.getPermissionsAsync();
    if (!permission.granted) {
      if (!permission.canAskAgain) return null;
      const decision = await Notifications.requestPermissionsAsync();
      if (!decision.granted) return null;
    }
    const projectId =
      Constants.expoConfig?.extra?.eas?.projectId ??
      Constants.easConfig?.projectId;
    if (!projectId)
      throw new Error(
        'O aplicativo não tem um projeto de notificações configurado.',
      );
    const token = await Notifications.getExpoPushTokenAsync({ projectId });
    return { expoToken: token.data };
  }

  private async setupAndroidChannel() {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });

    await Notifications.setNotificationChannelAsync('workout', {
      name: 'Workout Reminders',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#4CAF50',
    });

    await Notifications.setNotificationChannelAsync('progress', {
      name: 'Progress Updates',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#2196F3',
    });

    await Notifications.setNotificationChannelAsync('community', {
      name: 'Community',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF9800',
    });
  }
}

export const pushNotificationService = new PushNotificationService();
