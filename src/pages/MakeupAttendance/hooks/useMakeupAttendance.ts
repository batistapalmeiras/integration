// React
import { useEffect, useState } from 'react';
// Local
import { errorMessage } from '../../../lib/queryCache';
import { useAsyncAction } from '../../../lib/useAsyncAction';
import {
  getMakeupAttendanceContext,
  MakeupAttendanceContext,
  submitMakeupAttendance,
} from '../../../repositories/publicForms';

export function useMakeupAttendance(token: string) {
  const [context, setContext] = useState<MakeupAttendanceContext | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { run, running: submitting, error: submitError } = useAsyncAction();
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    getMakeupAttendanceContext(token)
      .then(setContext)
      .catch((e) => setLoadError(errorMessage(e)))
      .finally(() => setLoading(false));
  }, [token]);

  const submit = async (notes: string | undefined) => {
    await run(async () => {
      await submitMakeupAttendance(token, notes ?? null);
      setConfirmed(true);
    });
  };

  return { context, loadError, loading, submit, submitting, submitError, confirmed };
}
