import { DarkTheme, LightTheme } from '@/src/lib/theme';
import { useColorScheme } from 'react-native';
import { useProfile } from './ProfileContext';

export function useTheme() {
  const { profile, loading, updateProfile } = useProfile();
  const system = useColorScheme();
  const isDark = profile?.preferences.darkMode ?? system === 'dark';
  return {
    isDark,
    isLoading: loading,
    paperTheme: isDark ? DarkTheme : LightTheme,
    toggleTheme: () => updateProfile({ preferencias: { darkMode: !isDark } }),
  };
}
