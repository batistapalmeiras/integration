// React
import { Navigate, useParams } from 'react-router-dom';
// Local
import { memberPath } from '../../../../routes/paths';
import { PERSON_SECTIONS } from '../../../access';
import { AccessSection } from '../../components/AccessSection';
import { MemberIntegration } from '../../components/MemberIntegration';
import { MemberProfile } from '../../components/MemberProfile';
import { MemberShell } from './components/MemberShell';

const SECTIONS: string[] = Object.values(PERSON_SECTIONS);

export function MemberProfilePage() {
  const { id = '', section } = useParams<{ id: string; section: string }>();

  if (section !== undefined && !SECTIONS.includes(section)) return <Navigate to={memberPath(id)} replace />;

  const renderContent = () => {
    switch (section) {
      case PERSON_SECTIONS.access:
        return <AccessSection personId={id} />;
      case PERSON_SECTIONS.integration:
        return <MemberIntegration id={id} />;
      default:
        return <MemberProfile id={id} />;
    }
  };

  return <MemberShell personId={id}>{renderContent()}</MemberShell>;
}
