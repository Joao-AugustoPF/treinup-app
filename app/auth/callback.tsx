import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

if (Platform.OS === 'web' && typeof window !== 'undefined')
  WebBrowser.maybeCompleteAuthSession();

export { SessionRedirect as default } from '@/src/components/SessionRedirect';
