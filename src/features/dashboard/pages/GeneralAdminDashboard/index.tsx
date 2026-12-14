// Local
import { AgendaPanel } from '../../components/AgendaPanel';
import { BirthdaysHeading, BirthdaysHighlight } from '../../components/BirthdaysHighlight';
import { ChurchMembersCard } from '../../components/ChurchMembersCard';
import { ConsolidationNotice } from '../../components/ConsolidationNotice';
import { DashboardShell } from '../../components/DashboardShell';
import { FunnelCards } from '../../components/FunnelSection';
import { MakeupNotesPanel } from '../../components/MakeupNotesPanel';
import { useGeneralAdminOverview } from '../../hooks/useGeneralAdminOverview';
import { agendaEntries } from '../../model/agenda';
import { AGENDA_TITLE } from '../../model/constants';
import { AreaTitle, FunnelArea, GeneralAdminGrid, GridArea } from './styles';

export function GeneralAdminDashboard() {
  const { overview, loading, error } = useGeneralAdminOverview();

  return (
    <DashboardShell loading={loading || !overview} error={error}>
      {() => {
        const { funnel, makeupNotes } = overview!;

        return (
          <GeneralAdminGrid>
            <GridArea $area="members">
              <ChurchMembersCard />
            </GridArea>
            <BirthdaysHeading area="birthdays-title" />
            <GridArea $area="birthdays">
              <BirthdaysHighlight />
              <ConsolidationNotice />
            </GridArea>
            <AreaTitle $area="agenda-title" id="agenda">
              {AGENDA_TITLE}
            </AreaTitle>
            <GridArea $area="agenda">
              <AgendaPanel
                titled={false}
                entries={agendaEntries(overview!)}
                emptyText="Nenhum café ou turma agendado."
              />
              {makeupNotes.length > 0 && <MakeupNotesPanel notes={makeupNotes} />}
            </GridArea>
            <AreaTitle $area="title" id="integration">
              Integração
            </AreaTitle>
            <FunnelArea>
              <FunnelCards counts={funnel} />
            </FunnelArea>
          </GeneralAdminGrid>
        );
      }}
    </DashboardShell>
  );
}
