// Local
import { storedValue } from '../../../shared/lib/storage';
import { SignupProgress } from '../model/types';

export const signupProgress = storedValue<SignupProgress>('integration-signup-progress', 'session');
