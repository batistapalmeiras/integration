// Local
import { InfoEntry } from '../../visitors';

export const hasAnswers = (entries: InfoEntry[]) => entries.some((entry) => entry.answered);
