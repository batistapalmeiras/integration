// Local
import { storedValue } from '../../../lib/storage';
import { MembershipFlowProgress } from '../components/MembershipFormFlow';
import { InterestProgress } from '../model/types';

export const interestProgress = storedValue<InterestProgress>('membership-interest-progress', 'session');
export const interestFormProgress = storedValue<MembershipFlowProgress>('membership-interest-form', 'session');
