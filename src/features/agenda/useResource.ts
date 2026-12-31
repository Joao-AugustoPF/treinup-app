import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

export function useResource<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(true);
  const controller = useRef<AbortController | null>(null);
  const refresh = useCallback(async () => {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setLoading(true);
    try {
      const result = await load(current.signal);
      if (!current.signal.aborted) {
        setData(result);
        setError(undefined);
      }
    } catch (failure) {
      if (!current.signal.aborted)
        setError(
          failure instanceof Error
            ? failure.message
            : 'Não foi possível carregar.',
        );
    } finally {
      if (!current.signal.aborted) setLoading(false);
    }
  }, [load]);
  useFocusEffect(
    useCallback(() => {
      setData(undefined);
      void refresh();
      return () => controller.current?.abort();
    }, [refresh]),
  );
  return { data, error, loading, refresh };
}
