// Libs
import { onlyDigits, useAuthCtx } from 'bp-kit';
// Local
import { refreshMembershipPendingCount } from '../../../shared/lib/queryCache';
import {
  deletePersonRow,
  insertStatusHistory,
  updatePersonFields,
  updatePersonStatus,
} from '../../../shared/repositories/people';
import { MEMBERSHIP_PENDING } from '../model/constants';
import { PersonStatus, UpdatePersonInput } from '../model/types';
import { confirmMember as confirmMemberUseCase, MemberConfirmation } from '../services/confirmMember';
import { reactivatePerson } from '../services/reactivatePerson';
import { VisitorProfileState } from './useProfile';

export type VisitorActions = ReturnType<typeof useActions>;

export function useActions({ id, person, setPerson, reload }: VisitorProfileState) {
  const { user } = useAuthCtx();

  const updateFields = async (fields: Record<string, unknown>) => {
    setPerson(await updatePersonFields(id, fields));
  };

  const updatePerson = (values: UpdatePersonInput) =>
    updateFields({
      name: values.name.trim(),
      phone: onlyDigits(values.phone),
      age: values.age ? Number(values.age) : null,
      email: values.email || null,
      updated_at: new Date().toISOString(),
    });

  const changeStatus = async (toStatus: PersonStatus, note?: string, extra: Record<string, unknown> = {}) => {
    if (!person) return;

    const updated = await updatePersonStatus(id, toStatus, extra);

    await insertStatusHistory({ personId: id, fromStatus: person.status, toStatus, changedBy: user?.id, note });
    setPerson(updated);
  };

  const archive = () => changeStatus('archived');

  const reactivate = async () => {
    if (!person) return;

    setPerson(await reactivatePerson(person, user?.id));
  };

  const deletePerson = async () => {
    await deletePersonRow(id);

    if (person?.status === MEMBERSHIP_PENDING) refreshMembershipPendingCount();
  };

  const confirmMember = async (confirmation: MemberConfirmation) => {
    if (!person) return;

    setPerson(await confirmMemberUseCase(person, confirmation, user?.id));
    await reload();
  };

  return { updateFields, updatePerson, archive, reactivate, deletePerson, confirmMember };
}
