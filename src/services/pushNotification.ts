import Constants from 'expo-constants';
import * as Device from 'expo-device';
import {
  AndroidImportance,
  getExpoPushTokenAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';
import { Platform } from 'react-native';

export type PushNotificationToken = {
  expoToken: string;
};

class PushNotificationService {
  constructor() {
    if (Platform.OS !== 'web') this.setupNotificationHandler();
  }

  private setupNotificationHandler() {
    setNotificationHandler({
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
    const permission = await getPermissionsAsync();
    if (!permission.granted) {
      if (!permission.canAskAgain) return null;
      const decision = await requestPermissionsAsync();
      if (!decision.granted) return null;
    }
    const projectId =
      Constants.expoConfig?.extra?.eas?.projectId ??
      Constants.easConfig?.projectId;
    if (!projectId)
      throw new Error(
        'O aplicativo não tem um projeto de notificações configurado.',
      );
    const token = await getExpoPushTokenAsync({ projectId });
    return { expoToken: token.data };
  }

  private async setupAndroidChannel() {
    await setNotificationChannelAsync('default', {
      name: 'Avisos gerais',
      importance: AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });

    await setNotificationChannelAsync('workout', {
      name: 'Lembretes de treino',
      importance: AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#4CAF50',
    });

    await setNotificationChannelAsync('progress', {
      name: 'Atualizações de progresso',
      importance: AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#2196F3',
    });

    await setNotificationChannelAsync('community', {
      name: 'Comunidade',
      importance: AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF9800',
    });
  }
}

export const pushNotificationService = new PushNotificationService();
