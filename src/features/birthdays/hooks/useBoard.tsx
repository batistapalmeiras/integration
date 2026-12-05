// React
import { useSearchParams } from 'react-router-dom';
// Local
import { birthdayMonth, birthdaysInMonth } from '../../../domain/birthdays';
import { todayKey } from '../../../domain/dates';
import { useMemberBirthdays } from '../../../queries/person';
import { MONTH_PARAM } from '../model/constants';
import { parseInteger } from '../model/month';

export function useBoard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, loading, error } = useMemberBirthdays();
  const month = parseInteger(searchParams.get(MONTH_PARAM), 1, 12) ?? birthdayMonth(todayKey());
  const selectMonth = (next: number) => setSearchParams({ [MONTH_PARAM]: String(next) }, { replace: true });

  return { month, selectMonth, birthdays: birthdaysInMonth(data ?? [], month), loading, error };
}
