// Components
import { DateBadge } from '../../../shared/components/DateBadge';
// Local
import { AGENDA_TITLE } from '../model/constants';
import { AgendaEntry } from '../model/types';
import { AgendaItem, AgendaList, AgendaTitle, Detail, Panel, PanelText, PanelTitle } from '../styles';

interface IAgendaPanelProps {
  entries: AgendaEntry[];
  emptyText: string;
  titled?: boolean;
}

export function AgendaPanel({ entries, emptyText, titled = true }: IAgendaPanelProps) {
  return (
    <Panel aria-labelledby="agenda">
      {titled && <PanelTitle id="agenda">{AGENDA_TITLE}</PanelTitle>}
      {entries.length === 0 && <PanelText>{emptyText}</PanelText>}
      <AgendaList>
        {entries.map((entry) => (
          <AgendaItem key={`${entry.date}-${entry.title}`}>
            <DateBadge date={entry.date} />
            <span>
              <AgendaTitle>{entry.title}</AgendaTitle>
              <Detail>{entry.detail}</Detail>
            </span>
          </AgendaItem>
        ))}
      </AgendaList>
    </Panel>
  );
}
