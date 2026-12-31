import { useColorScheme } from 'react-native';
import { dark, light } from '@/constants/theme';
import { useProfile } from '@/src/context/ProfileContext';

export function useColors() {
  const { profile } = useProfile();
  const system = useColorScheme();
  return (profile?.preferences.darkMode ?? system === 'dark') ? dark : light;
}
