// React
import { useCallback, useState } from 'react';
// Local
import { errorMessage } from './queryCache';
import { useLatest } from './useLatest';

const FALLBACK_ERROR = 'Não foi possível salvar.';

export function useAsyncAction(onError?: (message: string) => void) {
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const latestOnError = useLatest(onError);

  const run = useCallback(async <T>(action: () => Promise<T>): Promise<T | undefined> => {
    setRunning(true);
    setError(null);
    try {
      return await action();
    } catch (e) {
      const message = errorMessage(e) ?? FALLBACK_ERROR;
      setError(message);
      latestOnError.current?.(message);
      return undefined;
    } finally {
      setRunning(false);
    }
  }, [latestOnError]);

  return { run, running, error };
}
