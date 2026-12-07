// Local
import { storedValue } from '../../../lib/storage';
import { MemberUpdateSession } from '../model/types';

export const memberUpdateProgress = storedValue<MemberUpdateSession>('member-update-form', 'session');
