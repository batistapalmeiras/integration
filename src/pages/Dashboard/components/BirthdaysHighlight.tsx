// Libs
import { Skeleton, text } from 'bp-kit';
import { ChevronRight } from 'lucide-react';
// Components
import { DateBadge } from '../../../components/DateBadge';
import {
  birthdayAgeLabel,
  birthdayMonth,
  birthdaysInMonth,
  isBirthdayToday,
  MemberBirthday,
  upcomingBirthdaysThisMonth,
} from '../../../domain/birthdays';
import { monthName, todayKey, weekdayLabel } from '../../../domain/dates';
import { useMemberBirthdays } from '../../../queries/person';
import { NAV_ITEMS } from '../../../routes/navigation';
// Local
import {
  AgendaItem,
  AgendaList,
  AgendaTitle,
  AreaHeading,
  PanelTitle,
  Detail,
  Panel,
  PanelText,
  ViewAllButton,
} from '../styles';

const UPCOMING_BIRTHDAYS_LIMIT = 5;

function birthdayDetail(birthday: MemberBirthday, today: string): string {
  const day = isBirthdayToday(birthday.birthDate, today)
    ? 'Hoje'
    : weekdayLabel(`${today.slice(0, 4)}${birthday.birthDate.slice(4)}`);
  const age = birthdayAgeLabel(birthday.birthDate, Number(today.slice(0, 4)), today);
  return age ? `${day} · ${age.toLowerCase()}` : day;
}

function birthdaysTitle(today: string): string {
  return `Aniversariantes de ${monthName(birthdayMonth(today)).toLowerCase()}`;
}

export function BirthdaysHeading({ area }: { area: string }) {
  const { data } = useMemberBirthdays();
  const today = todayKey();
  const monthTotal = birthdaysInMonth(data ?? [], birthdayMonth(today)).length;

  return (
    <AreaHeading $area={area}>
      <PanelTitle id="birthdays-title">{birthdaysTitle(today)}</PanelTitle>
      {monthTotal > 0 && (
        <ViewAllButton to={NAV_ITEMS.birthdays.path}>
          Ver todos
          <ChevronRight size={16} aria-hidden="true" />
        </ViewAllButton>
      )}
    </AreaHeading>
  );
}

export function BirthdaysHighlight() {
  const { data, loading, error } = useMemberBirthdays();
  const today = todayKey();
  const month = monthName(birthdayMonth(today)).toLowerCase();
  const monthTotal = birthdaysInMonth(data ?? [], birthdayMonth(today)).length;
  const upcoming = upcomingBirthdaysThisMonth(data ?? [], today);
  const shown = upcoming.slice(0, UPCOMING_BIRTHDAYS_LIMIT);

  return (
    <Panel aria-labelledby="birthdays-title">
      {loading && <Skeleton $h="120px" />}
      {!loading && !!error && <PanelText>{text.feedback.loadError}</PanelText>}
      {!loading && !error && monthTotal === 0 && <PanelText>Nenhum membro faz aniversário em {month}.</PanelText>}
      {!loading && !error && monthTotal > 0 && upcoming.length === 0 && (
        <PanelText>Os aniversários de {month} já passaram.</PanelText>
      )}
      {shown.length > 0 && (
        <AgendaList>
          {shown.map((birthday) => (
            <AgendaItem key={birthday.personId}>
              <DateBadge date={birthday.birthDate} strong={isBirthdayToday(birthday.birthDate, today)} />
              <span>
                <AgendaTitle>{birthday.name}</AgendaTitle>
                <Detail>{birthdayDetail(birthday, today)}</Detail>
              </span>
            </AgendaItem>
          ))}
        </AgendaList>
      )}
    </Panel>
  );
}
