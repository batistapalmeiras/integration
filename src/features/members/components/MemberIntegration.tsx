// React
import { Navigate } from 'react-router-dom';
// Libs
import { Empty, Skeleton, useModal } from 'bp-kit';
// Components
import { Panel } from '../../../components/Panel';
// Local
import { canLeavePhoneEmpty } from '../../../domain/memberRecords';
import { isFromIntegration } from '../../../domain/origin';
import { memberPath } from '../../../routes/paths';
import { useMemberPage } from '../../../queries/person';
import { useAnswers } from '../hooks/useAnswers';
import { CHURCH_RECORD_SECTION } from '../model/constants';
import { RecordColumns } from '../styles/MemberProfile';
import { AnswersSections } from './AnswersSections';
import { EditSectionModal } from './MemberProfile/components/EditSectionModal';
import { RecordPanelBlock } from './RecordPanelBlock';

interface IMemberIntegrationProps {
  id: string;
}

export function MemberIntegration({ id }: IMemberIntegrationProps) {
  const { open, close, modal } = useModal('drawer', { fullScreenOnMobile: true });
  const pageQuery = useMemberPage(id);
  const { sections } = useAnswers(id);
  const page = pageQuery.data;

  if (pageQuery.error) return <Empty title="Membro não encontrado" description={pageQuery.error} />;
  if (!page || !CHURCH_RECORD_SECTION) return <Skeleton $h="320px" />;

  const section = CHURCH_RECORD_SECTION;
  if (!isFromIntegration(page.info.origin)) return <Navigate to={memberPath(id)} replace />;

  const { record, info } = page;
  const councils = info.council ? [info.council] : [];

  const edit = () =>
    open(
      <EditSectionModal
        personId={id}
        record={record}
        section={section}
        optionalPhone={canLeavePhoneEmpty(info.origin)}
        close={close}
      />,
    );

  return (
    <>
      <RecordColumns>
        <Panel aria-label={section.title}>
          <RecordPanelBlock section={section} record={record} councils={councils} onEdit={edit} />
        </Panel>
        <AnswersSections sections={sections} />
      </RecordColumns>
      {modal}
    </>
  );
}
