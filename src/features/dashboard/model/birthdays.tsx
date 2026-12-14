// Local
import { birthdayAgeLabel, isBirthdayToday, MemberBirthday } from '../../../shared/domain/birthdays';
import { weekdayLabel } from '../../../shared/domain/dates';

export function birthdayDetail(birthday: MemberBirthday, today: string): string {
  const day = isBirthdayToday(birthday.birthDate, today)
    ? 'Hoje'
    : weekdayLabel(`${today.slice(0, 4)}${birthday.birthDate.slice(4)}`);

  const age = birthdayAgeLabel(birthday.birthDate, Number(today.slice(0, 4)), today);
  return age ? `${day} · ${age.toLowerCase()}` : day;
}
