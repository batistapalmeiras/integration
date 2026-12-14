// Local
import { CouncilDate } from '../../../shared/domain/councils';
import { MemberRecord } from '../../../shared/domain/memberRecords';
import { displayValue, MEMBER_RECORD_SECTIONS } from '../../memberRecord';
import { answerEntry, InfoEntry, wideAnswerEntry } from '../../visitors';

export const hasAnswers = (entries: InfoEntry[]) => entries.some((entry) => entry.answered);

export function churchLifeEntries(record: MemberRecord, councils: CouncilDate[]): InfoEntry[] {
  const section = MEMBER_RECORD_SECTIONS.find((item) => item.id === 'church');

  return (section?.fields ?? []).map((field) => {
    const value = displayValue(record, field, councils);
    return field.wide ? wideAnswerEntry(field.label, value) : answerEntry(field.label, value);
  });
}
