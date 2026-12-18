// React
import { ReactNode } from 'react';
// Libs
import { Button, Empty, Skeleton, text, theme, useMediaQuery, useModal } from 'bp-kit';
import { Plus } from 'lucide-react';
// Components
import {
  List,
  ListChevron,
  ListGrow,
  ListHeader,
  ListItem,
  ListRowButton,
  ListRowText,
  ListSlot,
  ListStatusCell,
} from '../../../shared/components/List';
import { NameWithAvatar } from '../../../shared/components/NameWithAvatar';
import { PageHeader } from '../../../shared/components/PageHeader';
// Local
import { CommunityGroupWithCount, GroupInput, WEEK_DAY_LABELS, WeekDay } from '../../../shared/domain/communityGroups';
import { CountPill, DayText, DaySuffix, HeaderCounts } from '../styles/GroupTable';
import { GroupModal } from './GroupModal';

const PEOPLE_COLUMN_WIDTH = 72;

interface IGroupTableProps {
  title: string;
  fieldLabel: string;
  rows: CommunityGroupWithCount[];
  loading: boolean;
  error: string | null;
  smallGroup?: boolean;
  tileFor?: (name: string) => ReactNode;
  counts: ReactNode;
  onAdd: (input: GroupInput) => Promise<void>;
  onRowClick: (id: string) => void;
}

export function GroupTable({ title, fieldLabel, rows, loading, error, smallGroup, tileFor, counts, onAdd, onRowClick }: IGroupTableProps) {
  const { open, close, modal } = useModal('drawer');
  const inlineAction = useMediaQuery(`(min-width: ${theme.breakpoints.tablet})`);

  const openAdd = () =>
    open(
      <GroupModal
        title={`Novo ${fieldLabel.toLowerCase()}`}
        fieldLabel={fieldLabel}
        smallGroup={smallGroup}
        close={close}
        onSave={onAdd}
      />,
    );

  const dayColumn = smallGroup && inlineAction;

  const nameCell = (row: CommunityGroupWithCount) => {
    if (!tileFor) return row.name;

    return (
      <NameWithAvatar name={row.name} avatar={tileFor(row.name)}>
        {smallGroup && !inlineAction && row.meetingDay && <DayText>{WEEK_DAY_LABELS[row.meetingDay]}</DayText>}
      </NameWithAvatar>
    );
  };

  const addButton = (
    <Button variant="secondary" onClick={openAdd}>
      <Plus size={16} />
      Adicionar
    </Button>
  );

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={inlineAction && !loading && !error ? <HeaderCounts>{counts}</HeaderCounts> : undefined}
        back
        action={addButton}
      />

      {!inlineAction && !loading && !error && counts}

      {loading && <Skeleton $h="240px" />}
      {!loading && error && <Empty title={text.feedback.loadError} description={error} />}
      {!loading && !error && rows.length === 0 && (
        <Empty title={`Nenhum ${fieldLabel.toLowerCase()} cadastrado`} description="Adicione o primeiro pelo botão acima." />
      )}

      {!loading && !error && rows.length > 0 && (
        <List>
          <ListHeader aria-hidden="true">
            <ListGrow>Nome</ListGrow>
            {dayColumn && <ListStatusCell>Dia</ListStatusCell>}
            <ListSlot $width={PEOPLE_COLUMN_WIDTH}>Pessoas</ListSlot>
            <ListSlot $width={16} />
          </ListHeader>
          {rows.map((row) => (
            <ListItem key={row.id}>
              <ListRowButton type="button" onClick={() => onRowClick(row.id)}>
                <ListRowText>{nameCell(row)}</ListRowText>
                {dayColumn && (
                  <ListStatusCell>{row.meetingDay ? <DayName day={row.meetingDay} /> : '—'}</ListStatusCell>
                )}
                <ListSlot $width={PEOPLE_COLUMN_WIDTH}>
                  <CountPill>{row.peopleCount}</CountPill>
                </ListSlot>
                <ListChevron />
              </ListRowButton>
            </ListItem>
          ))}
        </List>
      )}

      {modal}
    </div>
  );
}

const WEEKDAY_SUFFIX = '-feira';

function DayName({ day }: { day: WeekDay }) {
  const label = WEEK_DAY_LABELS[day];
  if (!label.endsWith(WEEKDAY_SUFFIX)) return label;
  return (
    <>
      {label.slice(0, -WEEKDAY_SUFFIX.length)}
      <DaySuffix>{WEEKDAY_SUFFIX}</DaySuffix>
    </>
  );
}
