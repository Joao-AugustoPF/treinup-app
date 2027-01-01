import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { Inter_800ExtraBold } from '@expo-google-fonts/inter/800ExtraBold';

export const font = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extra: 'Inter_800ExtraBold',
} as const;
export const inter = {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
};
export const light = {
  statusBarStyle: 'dark' as 'light' | 'dark',
  bg: '#FFFFFF',
  surface: '#FFFFFF',
  muted: '#F4F6F8',
  text: '#1C252E',
  sub: '#586979',
  line: '#E2E8F0',
  primary: '#195EC3',
  soft: '#EAF3FF',
  success: '#087550',
  danger: '#BD2131',
  warning: '#985600',
};
export const dark: typeof light = {
  statusBarStyle: 'light',
  bg: '#141A21',
  surface: '#1C252E',
  muted: '#273543',
  text: '#F7FAFC',
  sub: '#B1C0CF',
  line: '#344458',
  primary: '#8BC2FF',
  soft: '#1C385B',
  success: '#6CDEAC',
  danger: '#FF9393',
  warning: '#FFCB6C',
};
