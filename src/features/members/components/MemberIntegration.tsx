// React
import { Navigate } from 'react-router-dom';
// Libs
import { Empty, Skeleton } from 'bp-kit';
// Local
import { isFromIntegration } from '../../../shared/domain/origin';
import { memberPath } from '../../../routes/paths';
import { useMemberPage } from '../../../shared/queries/person';
import { useAnswers } from '../hooks/useAnswers';
import { RecordColumns } from '../styles/MemberProfile';
import { AnswersSections } from './AnswersSections';

interface IMemberIntegrationProps {
  id: string;
}

export function MemberIntegration({ id }: IMemberIntegrationProps) {
  const pageQuery = useMemberPage(id);
  const { sections } = useAnswers(id);
  const page = pageQuery.data;

  if (pageQuery.error) return <Empty title="Membro não encontrado" description={pageQuery.error} />;
  if (!page) return <Skeleton $h="320px" />;
  if (!isFromIntegration(page.info.origin)) return <Navigate to={memberPath(id)} replace />;

  return (
    <RecordColumns>
      <AnswersSections sections={sections} />
    </RecordColumns>
  );
}
