// Local
import { AgendaPanel } from '../../components/AgendaPanel';
import { DashboardShell } from '../../components/DashboardShell';
import { MakeupNotesPanel } from '../../components/MakeupNotesPanel';
import { useTeacherOverview } from '../../hooks/useTeacherOverview';
import { teacherAgendaEntries } from '../../model/agenda';
import { SpacedSection } from '../../styles';

export function TeacherDashboard() {
  const { overview, loading, error } = useTeacherOverview();

  return (
    <DashboardShell loading={loading || !overview} error={error}>
      {() => {
        const { cohorts, makeupNotes } = overview!;
        const entries = teacherAgendaEntries(cohorts);

        return (
          <>
            <AgendaPanel entries={entries} emptyText="Nenhuma aula agendada." />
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
