// Local
import { birthdayAgeLabel, isBirthdayToday, MemberBirthday } from '../../../shared/domain/birthdays';
import { weekdayLabel } from '../../../shared/domain/dates';

export function birthdayDetail(birthday: MemberBirthday, today: string): string {
  const currentYear = Number(today.slice(0, 4));
  const year = birthday.birthDate.slice(5) < today.slice(5) ? currentYear + 1 : currentYear;

  const day = isBirthdayToday(birthday.birthDate, today)
    ? 'Hoje'
    : weekdayLabel(`${year}${birthday.birthDate.slice(4)}`);

  const age = birthdayAgeLabel(birthday.birthDate, year, today);
  return age ? `${day} · ${age.toLowerCase()}` : day;
}
