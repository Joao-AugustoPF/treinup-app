import { useProfile } from './ProfileContext';
import type { UserProfile } from '../services/profile';

type Settings = UserProfile['privacy'] & { showNotificationIcon: boolean };

export function usePrivacy() {
  const { profile, loading, refreshProfile, updateProfile } = useProfile();
  const privacySettings: Settings = {
    publicProfile: false,
    showWorkouts: true,
    showProgress: true,
    showClasses: true,
    showEvaluation: true,
    ...profile?.privacy,
    showNotificationIcon: profile?.preferences.showNotificationIcon ?? true,
  };
  const updatePrivacySetting = (key: keyof Settings, value: boolean) =>
    updateProfile(
      key === 'showNotificationIcon'
        ? { preferencias: { showNotificationIcon: value } }
        : { privacidade: { [key]: value } },
    );
  return {
    privacySettings,
    isLoading: loading,
    updatePrivacySetting,
    refreshPrivacySettings: refreshProfile,
  };
}
