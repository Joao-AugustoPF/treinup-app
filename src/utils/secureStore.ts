import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// A prévia web mantém as credenciais apenas na memória da aba.
const memory = new Map<string, string>();
const web = Platform.OS === 'web';

export const secureStore = {
  async get(key: string) {
    return web ? (memory.get(key) ?? null) : SecureStore.getItemAsync(key);
  },
  async set(key: string, value: string) {
    if (web) memory.set(key, value);
    else
      await SecureStore.setItemAsync(key, value, {
        keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      });
  },
  async remove(key: string) {
    if (web) memory.delete(key);
    else await SecureStore.deleteItemAsync(key);
  },
};
