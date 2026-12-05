// React
import { Navigate, useParams } from 'react-router-dom';
// Local
import { memberPath } from '../../../../routes/paths';
import { AccessSection } from '../../components/AccessSection';
import { MemberProfile } from '../../components/MemberProfile';
import { MemberShell } from './components/MemberShell';

const ACCESS_SECTION = 'acesso';

export function MemberProfilePage() {
  const { id = '', section } = useParams<{ id: string; section: string }>();

  if (section !== undefined && section !== ACCESS_SECTION) return <Navigate to={memberPath(id)} replace />;

  return (
    <MemberShell personId={id}>
      {section === ACCESS_SECTION ? <AccessSection personId={id} /> : <MemberProfile id={id} />}
    </MemberShell>
  );
}
