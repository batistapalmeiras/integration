// Libs
import { useAuthCtx } from 'bp-kit';
// Local
import { setQueryData, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { useHasUpcomingCoffeeEvent } from '../../../shared/queries/reference';
import { fetchLastContactAttempt } from '../../../shared/repositories/people';
import { CONTACT_PANEL_STAGES, CONTACT_STAGES } from '../model/constants';
import { ContactAttemptRecord, ContactResult, PersonStatus } from '../model/types';
import { editLastContactAttempt as editLastContactAttemptUseCase } from '../services/editLastContactAttempt';
import { registerContactAttempt as registerContactAttemptUseCase } from '../services/registerContactAttempt';
import { VisitorActions } from './useActions';
import { VisitorProfileState } from './useProfile';

export function useContactStage({ id, person, setPerson }: VisitorProfileState, { updateFields }: VisitorActions) {
  const { user } = useAuthCtx();
  const status = person?.status ?? '';
  const inContactStage = CONTACT_STAGES.includes(status as PersonStatus);

  const lastAttemptQuery = useQuery(
    queryKeys.personLastContactAttempt(id, status),
    async () => (await fetchLastContactAttempt(id)) as ContactAttemptRecord | null,
    { enabled: inContactStage },
  );

  const lastAttempt = inContactStage ? (lastAttemptQuery.data ?? null) : null;
  const hasCoffeeEvent = useHasUpcomingCoffeeEvent(CONTACT_PANEL_STAGES.includes(status as PersonStatus)).data ?? null;

  const registerContactAttempt = async (values: { result: ContactResult }) => {
    if (!person) return;

    setPerson(await registerContactAttemptUseCase(person, values.result, user?.id));
  };

  const editLastContactAttempt = async (result: ContactResult) => {
    if (!lastAttempt || !person) return;

    const updated = await editLastContactAttemptUseCase(person, lastAttempt.id, result, user?.id);

    setPerson(updated);
    setQueryData(queryKeys.personLastContactAttempt(id, updated.status), { ...lastAttempt, result });
  };

  const markWhatsAppOpened = () => updateFields({ whatsapp_opened_at: new Date().toISOString() });

  return { lastAttempt, hasCoffeeEvent, registerContactAttempt, editLastContactAttempt, markWhatsAppOpened };
}
