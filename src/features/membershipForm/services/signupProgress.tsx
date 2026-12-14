// Local
import { storedValue } from '../../../shared/lib/storage';
import { MembershipFlowProgress } from '../components/MembershipFormFlow';
import { SignupPhase } from '../model/types';

export const signupPhase = storedValue<SignupPhase>('membership-signup-phase', 'session');
export const signupFormProgress = storedValue<MembershipFlowProgress>('membership-signup-form', 'session');
