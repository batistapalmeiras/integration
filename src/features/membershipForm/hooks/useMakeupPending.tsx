// React
import { useEffect, useState } from 'react';
// Local
import { errorMessage } from '../../../shared/lib/queryCache';
import { loadKnownVisitor } from '../../../shared/lib/visitorIdentity';
import { checkMakeupPhone } from '../../../shared/repositories/publicForms';

const FALLBACK_REASON = 'Não foi possível verificar as aulas que faltam.';

interface IMakeupPending {
  lessonNumbers: number[];
  unavailableReason: string | null;
}

export function useMakeupPending(enabled: boolean): IMakeupPending | null {
  const [pending, setPending] = useState<IMakeupPending | null>(null);

  useEffect(() => {
    const visitor = loadKnownVisitor();
    if (!enabled || !visitor) return;

    let active = true;

    checkMakeupPhone(visitor.phone)
      .then((found) => active && setPending({ lessonNumbers: found.lessonNumbers, unavailableReason: null }))
      .catch((error) => active && setPending({ lessonNumbers: [], unavailableReason: errorMessage(error) ?? FALLBACK_REASON }));

    return () => {
      active = false;
    };
  }, [enabled]);

  return pending;
}
