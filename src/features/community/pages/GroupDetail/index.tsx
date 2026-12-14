// React
import { useNavigate, useParams } from 'react-router-dom';
// Libs
import { Button, Empty, IconButton, Skeleton, text } from 'bp-kit';
import { CalendarDays, Crown, House, Pencil, Plus, UserMinus } from 'lucide-react';
// Components
import { AddButton } from '../../../../shared/components/AddButton';
import { ConsolidationPill } from '../../../../shared/components/ConsolidationPill';
import { InfoLine, InfoPanel } from '../../../../shared/components/InfoLine';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { PeopleCount } from '../../../../shared/components/PeopleCount';
import { TonePill } from '../../../../shared/components/StatusPill';
import { Table, TableWrapper, Td, Th, Tr } from '../../../../shared/components/Table';
// Local
import { CommunityGroup, PersonInGroup, WEEK_DAY_LABELS } from '../../../../shared/domain/communityGroups';
import { AppRoute } from '../../../../routes/paths';
import { ministryTile } from '../../components/GroupTile';
import { useGroupActions } from '../../hooks/useGroupActions';
import { GroupDetailState, GroupRouteType, useGroupDetail } from '../../hooks/useGroupDetail';
import { rolesOf } from '../../model/roles';
import { RolePeople } from './components/RolePeople';
import { NameCell, Stack } from './styles';
import { useDialogs } from './useDialogs';

interface ICommunityGroupDetailPageProps {
  type: GroupRouteType;
}

export function CommunityGroupDetailPage({ type }: ICommunityGroupDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const detail = useGroupDetail(type, id ?? '');
  const { group, loading, error, label } = detail;

  if (loading) return <Skeleton $h="320px" />;
  if (error || !group) return <Empty title={`${label} não encontrado`} description={error ?? ''} />;

  return <GroupDetailContent detail={detail} group={group} />;
}

interface IGroupDetailContentProps {
  detail: GroupDetailState;
  group: CommunityGroup;
}

function GroupDetailContent({ detail, group }: IGroupDetailContentProps) {
  const navigate = useNavigate();
  const { isPg, label, people, consolidating } = detail;
  const actions = useGroupActions(detail, group);
  const { openEdit, openAddMembers, openRemovePerson, modal, toast } = useDialogs({ detail, group, actions });

  const profilePath = (person: PersonInGroup) =>
    `${person.isMember ? AppRoute.Members : AppRoute.Visitors}/${person.id}`;

  const namesOf = (ids: string[]) => people.filter((person) => ids.includes(person.id));

  return (
    <Stack>
      <PageHeader
        title={group.name}
        subtitle={label}
        icon={isPg ? undefined : ministryTile(group.name, 48)}
        back
        action={
          <Button variant="secondary" onClick={openEdit}>
            <Pencil size={16} />
            Editar
          </Button>
        }
      />

      {!group.automatic && (
        <InfoPanel>
          {isPg && (
            <InfoLine icon={CalendarDays} label="Dia" empty={!group.meetingDay}>
              {group.meetingDay ? WEEK_DAY_LABELS[group.meetingDay] : 'Nenhum dia cadastrado'}
            </InfoLine>
          )}
          <RolePeople
            icon={Crown}
            singular="Líder"
            plural="Líderes"
            people={namesOf(group.leaderIds)}
            emptyText="Nenhum líder cadastrado"
          />
          {isPg && (
            <RolePeople
              icon={House}
              singular="Anfitrião"
              plural="Anfitriões"
              people={namesOf(group.hostIds)}
              emptyText="Nenhum anfitrião cadastrado"
            />
          )}
        </InfoPanel>
      )}


      {people.length === 0 && (
        <Empty
          title="Ninguém vinculado ainda"
          description={
            group.automatic
              ? 'Os líderes dos Pequenos Grupos aparecem aqui.'
              : 'Use o botão acima para adicionar pessoas.'
          }
        />
      )}

      {people.length > 0 && (
        <div>
          <PeopleCount count={people.length} />
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <Th>{text.fields.name}</Th>
                  {!group.automatic && <Th $shrink />}
                </tr>
              </thead>
              <tbody>
                {people.map((person) => (
                  <Tr key={person.id} $clickable onClick={() => navigate(profilePath(person))}>
                    <Td data-label={text.fields.name}>
                      <NameCell>
                        {person.name}
                        {rolesOf(group, person.id).map((role) => (
                          <TonePill key={role} $tone="success">
                            {role}
                          </TonePill>
                        ))}
                        {consolidating[person.id] && <ConsolidationPill state={consolidating[person.id]} />}
                      </NameCell>
                    </Td>
                    {!group.automatic && (
                      <Td $shrink>
                        <IconButton
                          icon={<UserMinus size={14} />}
                          iconPosition="center"
                          variant="secondary"
                          size="sm"
                          aria-label={`Remover ${person.name}`}
                          title="Remover"
                          onClick={(e) => {
                            e.stopPropagation();
                            openRemovePerson(person);
                          }}
                        />
                      </Td>
                    )}
                  </Tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        </div>
      )}

      {!group.automatic && (
        <AddButton type="button" onClick={openAddMembers}>
          <Plus size={18} />
          Adicionar membros
        </AddButton>
      )}

      {modal}
      {toast}
    </Stack>
  );
}
