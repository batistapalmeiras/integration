// React
import { useEffect, useRef, useState } from 'react';
// Libs
import { onlyDigits } from 'bp-kit';
// Local
import { findPersonByPhone } from '../../../shared/repositories/people';
import { Person } from '../model/types';

const MIN_PHONE_DIGITS = 10;
const PHONE_LOOKUP_DEBOUNCE_MS = 400;

export function useExistingPersonByPhone(phone: string | undefined) {
  const [existing, setExisting] = useState<Person | null>(null);
  const checkedPhone = useRef('');

  useEffect(() => {
    const digits = onlyDigits(phone ?? '');
    if (digits.length < MIN_PHONE_DIGITS || digits === checkedPhone.current) return;

    const timeout = setTimeout(() => {
      checkedPhone.current = digits;
      findPersonByPhone(digits).then((person) => person && setExisting(person));
    }, PHONE_LOOKUP_DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [phone]);

  return { existing, dismiss: () => setExisting(null) };
}
