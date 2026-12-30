import * as WebBrowser from 'expo-web-browser';
import { Redirect } from 'expo-router';
import { Platform } from 'react-native';

if (Platform.OS === 'web' && typeof window !== 'undefined')
  WebBrowser.maybeCompleteAuthSession();

export default function ReturnToApp() {
  return <Redirect href="/" />;
}
