// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Empty, Skeleton, text } from 'bp-kit';
// Components
import { PageHeader } from '../../../../shared/components/PageHeader';
// Local
import { Table, TableWrapper, Td, Th, Tr } from '../../../../shared/components/Table';
import { formatDate } from '../../../../shared/domain/dates';
import { errorMessage } from '../../../../shared/lib/queryCache';
import { useCouncils } from '../../../../shared/queries/councils';
import { councilPath } from '../../../../routes/paths';

export function CouncilsPage() {
  const navigate = useNavigate();
  const { data: councils, loading, error } = useCouncils();
  const loadError = errorMessage(error);

  return (
    <div>
      <PageHeader title="Conselhos Administrativos" back />

      {loading && <Skeleton $h="180px" />}

      {!loading && loadError && <Empty title={text.feedback.loadError} description={loadError} />}

      {!loading && !loadError && councils?.length === 0 && (
        <Empty
          title="Nenhum Conselho Administrativo criado"
          description='Crie um em Conselho, no botão "Conselho".'
        />
      )}

      {!loading && !loadError && councils && councils.length > 0 && (
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <Th>Reunião</Th>
                <Th $shrink>Aprovados</Th>
              </tr>
            </thead>
            <tbody>
              {councils.map((council) => (
                <Tr key={council.id} $clickable onClick={() => navigate(councilPath(council.id))}>
                  <Td>{formatDate(council.meetingDate)}</Td>
                  <Td $shrink>{council.memberCount}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </TableWrapper>
      )}
    </div>
  );
}
