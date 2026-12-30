// Libs
import { Skeleton, text } from "bp-kit";
import { ChevronRight } from "lucide-react";
// Components
import { DateBadge } from "../../../shared/components/DateBadge";
import { ListChevron, ListGrow } from "../../../shared/components/List";
import { birthdayMonth, birthdaysInMonth, upcomingBirthdaysInWeek, isBirthdayToday } from "../../../shared/domain/birthdays";
import { todayKey } from "../../../shared/domain/dates";
import { useMemberBirthdays } from "../../../shared/queries/person";
import { NAV_ITEMS } from "../../../routes/navigation";
import { memberPath } from "../../../routes/paths";
// Local
import { birthdayDetail } from "../model/birthdays";
import {
  AgendaList,
  AgendaTitle,
  PanelTitle,
  Detail,
  Panel,
  PanelText,
  ViewAllButton,
} from "../styles";
import { AreaHeading, BirthdayLink } from "../styles/BirthdaysHighlight";

export function BirthdaysHeading({ area }: { area: string }) {
  const { data } = useMemberBirthdays();
  const today = todayKey();
  const monthTotal = birthdaysInMonth(data ?? [], birthdayMonth(today)).length;

  return (
    <AreaHeading $area={area}>
      <PanelTitle id="birthdays-title">Aniversariantes da semana</PanelTitle>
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
  const week = upcomingBirthdaysInWeek(data ?? [], today);

  return (
    <Panel aria-labelledby="birthdays-title">
      {loading && <Skeleton $h="120px" />}
      {!loading && !!error && <PanelText>{text.feedback.loadError}</PanelText>}
      {!loading && !error && week.length === 0 && (
        <PanelText>Nenhum aniversário até o fim da semana.</PanelText>
      )}
      {week.length > 0 && (
        <AgendaList>
          {week.map((birthday) => (
            <BirthdayLink key={birthday.personId} to={memberPath(birthday.personId)}>
              <DateBadge
                date={birthday.birthDate}
                strong={isBirthdayToday(birthday.birthDate, today)}
              />
              <ListGrow>
                <AgendaTitle>{birthday.name}</AgendaTitle>
                <Detail>{birthdayDetail(birthday, today)}</Detail>
              </ListGrow>
              <ListChevron />
            </BirthdayLink>
          ))}
        </AgendaList>
      )}
    </Panel>
  );
}
