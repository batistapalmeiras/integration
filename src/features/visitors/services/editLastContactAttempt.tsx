// Local
import { statusAfterContact } from '../model/contactAttempt';
import { ContactResult, Person } from '../model/types';
import { insertStatusHistory, updateContactAttemptResult, updatePersonStatus } from '../../../shared/repositories/people';
import { fieldsAfterContact, hasAttendedCoffee, placeAfterContact } from './contactFollowUp';

export async function editLastContactAttempt(
  person: Person,
  attemptId: string,
  result: ContactResult,
  actorId?: string,
): Promise<Person> {
  await updateContactAttemptResult(attemptId, result);

  const toStatus = statusAfterContact(result, await hasAttendedCoffee(person.id));

  const updated = await updatePersonStatus(person.id, toStatus, {
    coffee_retry_used: false,
    ...fieldsAfterContact(toStatus),
  });

  await insertStatusHistory({
    personId: person.id,
    fromStatus: person.status,
    toStatus,
    changedBy: actorId,
    note: 'Correção do registro de contato anterior',
  });

  await placeAfterContact(person.id, toStatus);
  return updated;
}
