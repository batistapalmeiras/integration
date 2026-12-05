// Local
import { FormPerson } from '../model/types';
import { MOCK_PEOPLE } from '../services/mock';

export function usePeople(): FormPerson[] {
  return MOCK_PEOPLE;
}
