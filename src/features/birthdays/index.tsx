// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, capitalize, Empty, maskPhone, Skeleton, text, useMediaQuery, useToast } from 'bp-kit';
import { Copy } from 'lucide-react';
// Components
import { ArrowSwitcher } from '../../shared/components/ArrowSwitcher';
import { DateBadge } from '../../shared/components/DateBadge';
import { ListChevron, ListGrow } from '../../shared/components/List';
import { PageHeader } from '../../shared/components/PageHeader';
import { CountRow } from '../../shared/components/CountRow';
import { PeopleCount } from '../../shared/components/PeopleCount';
import { TonePill } from '../../shared/components/StatusPill';
import {
  birthdayAgeLabel,
  birthdaysListText,
  isBirthdayToday,
  shiftMonth,
} from '../../shared/domain/birthdays';
import { monthName, shortMonthName, todayKey } from '../../shared/domain/dates';
import { errorMessage } from '../../shared/lib/queryCache';
import { AppRoute } from '../../routes/paths';
// Local
import { MONTHS } from './model/constants';
import { useBoard } from './hooks/useBoard';
import { BirthdayCard, BirthdayGrid, Detail, MonthButton, MonthTabs, Name, RowButton } from './styles';

export function BirthdaysPage() {
  const navigate = useNavigate();
  const { month, selectMonth, birthdays, loading, error } = useBoard();
  const { show: showToast, toast } = useToast();
  const compact = useMediaQuery('(max-width: 1024px)');

  const today = todayKey();
  const currentYear = Number(today.slice(0, 4));
  const label = monthName(month);
  const count = birthdays.length;

  const copyList = async () => {
    const list = birthdaysListText(birthdays, currentYear, label.toLowerCase(), maskPhone);

    try {
      await navigator.clipboard.writeText(list);
      showToast('Lista copiada');
    } catch {
      showToast('Não foi possível copiar a lista');
    }
  };

  return (
    <div>
      <PageHeader title={`Aniversariantes ${currentYear}`} back />

      {compact ? (
        <ArrowSwitcher
          title={label}
          previousLabel="Mês anterior"
          nextLabel="Próximo mês"
          onPrevious={() => selectMonth(shiftMonth(month, -1))}
          onNext={() => selectMonth(shiftMonth(month, 1))}
        />
      ) : (
        <MonthTabs aria-label="Mês">
          {MONTHS.map((item) => (
            <MonthButton
              key={item}
              type="button"
              aria-label={monthName(item)}
              aria-pressed={item === month}
              $selected={item === month}
              onClick={() => selectMonth(item)}
            >
              {capitalize(shortMonthName(item))}
            </MonthButton>
          ))}
        </MonthTabs>
      )}

      {!loading && !error && (
        <CountRow>
          <PeopleCount count={count} />
          {count > 0 && (
            <Button type="button" variant="secondary" size="sm" onClick={copyList}>
              <Copy size={16} />
              Copiar lista
            </Button>
          )}
        </CountRow>
      )}

      {loading && <Skeleton $h="240px" />}

      {!loading && !!error && <Empty title={text.feedback.loadError} description={errorMessage(error) ?? ''} />}

      {!loading && !error && count === 0 && (
        <Empty title="Nenhum aniversariante" description={`Nenhum membro faz aniversário em ${label.toLowerCase()}.`} />
      )}

      {!loading && !error && count > 0 && (
        <BirthdayGrid>
          {birthdays.map((birthday) => {
            const isToday = isBirthdayToday(birthday.birthDate, today);
            const age = birthdayAgeLabel(birthday.birthDate, currentYear, today);
            return (
              <BirthdayCard key={birthday.personId} $today={isToday}>
                <RowButton type="button" onClick={() => navigate(`${AppRoute.Members}/${birthday.personId}`)}>
                  <DateBadge date={birthday.birthDate} strong={isToday} />
                  <ListGrow>
                    <Name>{birthday.name}</Name>
                    {age && <Detail>{age}</Detail>}
                  </ListGrow>
                  {isToday && <TonePill $tone="success">Hoje</TonePill>}
                  <ListChevron />
                </RowButton>
              </BirthdayCard>
            );
          })}
        </BirthdayGrid>
      )}

      {toast}
    </div>
  );
}
