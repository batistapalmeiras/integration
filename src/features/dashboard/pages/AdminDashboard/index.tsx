// Local
import { NAV_ITEMS } from '../../../../routes/navigation';
import { AgendaPanel } from '../../components/AgendaPanel';
import { DashboardShell } from '../../components/DashboardShell';
import { HighlightCards } from '../../components/HighlightCards';
import { MakeupNotesPanel } from '../../components/MakeupNotesPanel';
import { useAdminOverview } from '../../hooks/useAdminOverview';
import { agendaEntries } from '../../model/agenda';
import { countInIntegration } from '../../model/funnel';
import { SpacedSection } from '../../styles';

export function AdminDashboard() {
  const { overview, loading, error } = useAdminOverview();

  return (
    <DashboardShell loading={loading || !overview} error={error}>
      {() => {
        const { funnel, makeupNotes, volunteers } = overview!;

        return (
          <>
            <AgendaPanel
              entries={agendaEntries(overview!)}
              emptyText="Nenhum café ou turma agendado."
            />
            <HighlightCards
              label="Números da Integração"
              items={[
                { label: 'Na Integração', value: countInIntegration(funnel), icon: NAV_ITEMS.visitors.icon },
                {
                  label: 'No Conselho',
                  value: funnel.membership_pending ?? 0,
                  icon: NAV_ITEMS.membership.icon,
                },
                { label: 'Usuários', value: volunteers, icon: NAV_ITEMS.volunteers.icon },
              ]}
            />
            {makeupNotes.length > 0 && (
              <SpacedSection>
                <MakeupNotesPanel notes={makeupNotes} />
              </SpacedSection>
            )}
          </>
        );
      }}
    </DashboardShell>
  );
}
