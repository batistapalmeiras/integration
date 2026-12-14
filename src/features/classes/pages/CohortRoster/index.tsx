// React
import { useNavigate, useParams } from "react-router-dom";
// Libs
import { Button, Empty, Skeleton, text } from "bp-kit";
import { Lock } from "lucide-react";
// Components
import { PageHeader } from "../../../../shared/components/PageHeader";
// Local
import { CohortStatusPill } from "../../../../shared/components/CohortStatusPill";
import { LessonProgressPill } from "../../../../shared/components/LessonProgressPill";
import { StatusPill } from "../../../../shared/components/StatusPill";
import { Table, TableWrapper, Td, Th, Tr } from "../../../../shared/components/Table";
import { cohortClosureText } from "../../../../shared/domain/classesRoster";
import { AppRoute } from "../../../../routes/paths";
import { useCohortRoster } from '../../hooks/useCohortRoster';
import { NameCell, NamePrimary, NameSubtitle } from './styles';

export function CohortRosterPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { cohort, closure, roster, loading, error, closeCohort } =
    useCohortRoster(id ?? "");

  if (loading) return <Skeleton $h="320px" />;
  if (error || !cohort)
    return <Empty title="Turma não encontrada" description={error ?? ""} />;

  return (
    <div>
      <PageHeader
        title={cohort.name}
        subtitle={
          <CohortStatusPill
            status={cohort.status}
            detail={
              closure ? cohortClosureText(closure.at, closure.by) : undefined
            }
          />
        }
        back
        action={
          cohort.status === "active" ? (
            <Button variant="secondary" onClick={closeCohort}>
              <Lock size={16} />
              Encerrar turma
            </Button>
          ) : undefined
        }
      />

      {roster.length === 0 ? (
        <Empty
          title="Ninguém matriculado"
          description="Essa turma não teve matrículas."
        />
      ) : (
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <Th>{text.fields.name}</Th>
                <Th>{text.fields.status}</Th>
                <Th $hideOnMobile>Presenças</Th>
              </tr>
            </thead>
            <tbody>
              {roster.map((row) => (
                <Tr
                  key={row.enrollmentId}
                  $clickable
                  onClick={() =>
                    navigate(`${AppRoute.Visitors}/${row.personId}`)
                  }
                >
                  <Td $truncate>
                    <NameCell>
                      <NamePrimary title={row.name}>{row.name}</NamePrimary>
                      <NameSubtitle>
                        {row.lessonsAttended}/{row.totalLessons} presenças
                      </NameSubtitle>
                    </NameCell>
                  </Td>
                  <Td $shrink>
                    <StatusPill person={row} compact />
                  </Td>
                  <Td $hideOnMobile $shrink>
                    <LessonProgressPill
                      attended={row.lessonsAttended}
                      total={row.totalLessons}
                    >
                      {row.lessonsAttended}/{row.totalLessons}
                    </LessonProgressPill>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </TableWrapper>
      )}
    </div>
  );
}
