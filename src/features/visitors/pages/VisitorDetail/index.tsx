// React
import { Navigate, useNavigate, useParams } from 'react-router-dom';
// Libs
import { Empty, Skeleton } from 'bp-kit';
// Components
import { NotesPanel } from '../../../../shared/components/NotesPanel';
import { OptionsMenuButton } from '../../../../shared/components/OptionsMenu';
import { DirectSignupFlag } from '../../../../shared/components/DirectSignupFlag';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { StatusPill } from '../../../../shared/components/StatusPill';
// Local
import { VisitorNotFound } from '../../components/VisitorNotFound';
import { useRole } from '../../../access';
import { AppRoute } from '../../../../routes/paths';
import { hasRole, INTEGRATION_TEAM_ROLES, UserRole } from '../../../../shared/types/enums';
import { isDirectSignup } from '../../../../shared/domain/origin';
import { Person } from '../../model/types';
import { useActions } from '../../hooks/useActions';
import { useProfile, VisitorProfileState } from '../../hooks/useProfile';
import { usePersonNotes } from '../../../../shared/queries/person';
import { ContactPanel } from './components/ContactPanel';
import { NextStep } from './components/NextStep';
import { PersonDetailsCard } from './components/PersonDetailsCard';
import { ProgressStepper } from './components/ProgressStepper';
import { VisitHistory } from './components/VisitHistory';
import { useDialogs } from './useDialogs';
import { ActionArea, Content, Hero, HistoryArea, Layout, MenuSlot, NotesArea, SideArea, StatusLine } from './styles';

export function VisitorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const role = useRole();
  const visitorProfile = useProfile(id ?? '');
  const { person, loading, error } = visitorProfile;

  if (loading) return <Skeleton $h="320px" />;
  if (error || !person) return <VisitorNotFound error={error} />;

  if (person.status === 'member') {
    if (role === UserRole.GeneralAdmin) return <Navigate to={`${AppRoute.Members}/${person.id}`} replace />;
    return <Empty title={`${person.name} já é membro`} description="O perfil de membro fica com o Administrador Geral." />;
  }

  return <VisitorDetailContent visitorProfile={visitorProfile} person={person} />;
}

interface IVisitorDetailContentProps {
  visitorProfile: VisitorProfileState;
  person: Person;
}

function VisitorDetailContent({ visitorProfile, person }: IVisitorDetailContentProps) {
  const navigate = useNavigate();
  const role = useRole();
  const notes = usePersonNotes(person.id).data ?? [];
  const canManage = hasRole(role, INTEGRATION_TEAM_ROLES);

  const actions = useActions(visitorProfile);

  const menu = useDialogs({
    person,
    canManage,
    onSave: actions.updatePerson,
    onArchive: actions.archive,
    onReactivate: actions.reactivate,
    onDelete: actions.deletePerson,
  });

  return (
    <Content>
      <Hero>
        <div>
          <PageHeader title={person.name} back />
          <StatusLine>
            <StatusPill person={person} />
            {isDirectSignup(person.origin) && <DirectSignupFlag />}
            <MenuSlot>
              <OptionsMenuButton label="Mais ações" onClick={menu.openMenu} />
            </MenuSlot>
          </StatusLine>
        </div>
        <ProgressStepper status={person.status} />
      </Hero>

      <Layout>
        <ActionArea>
          <NextStep profile={visitorProfile} actions={actions} onContactRegistered={() => navigate(AppRoute.Visitors)} />
        </ActionArea>
        <SideArea>
          <ContactPanel person={person} onEdit={menu.openEdit} />
          <PersonDetailsCard person={person} onClick={() => navigate(`${AppRoute.Visitors}/${person.id}/detalhes`)} />
        </SideArea>
        <NotesArea>
          <NotesPanel personId={person.id} notes={notes} />
        </NotesArea>
        <HistoryArea>
          <VisitHistory person={person} profile={visitorProfile.profile} />
        </HistoryArea>
      </Layout>
      {menu.overlays}
    </Content>
  );
}
