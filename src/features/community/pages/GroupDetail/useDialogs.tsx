// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, ModalActions, ModalTitle, Typography, useModal, useToast } from 'bp-kit';
import { Trash2, UserMinus } from 'lucide-react';
// Local
import { CommunityGroup, PersonInGroup } from '../../../../shared/domain/communityGroups';
import { errorMessage } from '../../../../shared/lib/queryCache';
import { AppRoute } from '../../../../routes/paths';
import { AddMembersModal } from '../../components/AddMembersModal';
import { GroupModal } from '../../components/GroupModal';
import { GroupActions } from '../../hooks/useGroupActions';
import { GroupDetailState } from '../../hooks/useGroupDetail';
import { rolesOf } from '../../model/roles';

interface IUseDialogsProps {
  detail: GroupDetailState;
  group: CommunityGroup;
  actions: GroupActions;
}

export function useDialogs({ detail, group, actions }: IUseDialogsProps) {
  const navigate = useNavigate();
  const { open, close, modal } = useModal('drawer');
  const { show: showToast, toast } = useToast();
  const { isPg, label, people } = detail;
  const listRoute = isPg ? AppRoute.SmallGroups : AppRoute.Ministries;

  const openEdit = () =>
    open(
      <GroupModal
        title={`Editar ${group.name}`}
        fieldLabel={label}
        group={group}
        smallGroup={isPg}
        withLeaders={!group.automatic}
        groupMembers={people}
        onDelete={people.length === 0 ? openDelete : undefined}
        close={close}
        onSave={async (input) => {
          await actions.save(input);
          close();
        }}
      />,
    );

  const openAddMembers = () =>
    open(
      <AddMembersModal
        title={`Adicionar membros a ${group.name}`}
        currentIds={people.map((person) => person.id)}
        close={close}
        onAdd={async (personIds) => {
          try {
            await actions.addPeople(personIds);
          } catch (e) {
            showToast((e as { message?: string }).message ?? 'Não foi possível adicionar.');
          }
        }}
      />,
    );

  const openRemovePerson = (person: PersonInGroup) =>
    open(
      <>
        <ModalTitle onClose={close}>Remover {person.name}?</ModalTitle>
        <Typography type="p">
          O cadastro não é apagado. A pessoa apenas deixa de participar deste {label.toLowerCase()}
          {rolesOf(group, person.id).length > 0 && ` e deixa de ser ${rolesOf(group, person.id).join(' e ').toLowerCase()}`}.
        </Typography>
        <ModalActions>
          <Button
            type="button"
            variant="danger"
            onClick={async () => {
              try {
                await actions.removePerson(person.id);
                close();
              } catch (e) {
                showToast((e as { message?: string }).message ?? 'Não foi possível remover.');
              }
            }}
          >
            <UserMinus size={16} />
            Remover
          </Button>
        </ModalActions>
      </>,
    );

  const openDelete = () =>
    open(
      <>
        <ModalTitle onClose={close}>Excluir {group.name}?</ModalTitle>
        <Typography type="p">Essa ação não pode ser desfeita.</Typography>
        <ModalActions>
          <Button
            type="button"
            variant="danger"
            onClick={async () => {
              try {
                await actions.deleteGroup();
                close();
                navigate(listRoute);
              } catch (e) {
                showToast(errorMessage(e) ?? 'Não foi possível excluir.');
              }
            }}
          >
            <Trash2 size={16} />
            Excluir
          </Button>
        </ModalActions>
      </>,
    );

  return { openEdit, openAddMembers, openRemovePerson, modal, toast };
}
