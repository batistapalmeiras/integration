// Local
import { ENTRY_TYPE_DESCRIPTIONS, ENTRY_TYPE_LABELS, EntryType } from '../../../shared/types/church';

export function buildEntryTypeOptions() {
  return (Object.entries(ENTRY_TYPE_LABELS) as [EntryType, string][]).map(([value, label]) => ({
    value,
    label,
    description: ENTRY_TYPE_DESCRIPTIONS[value],
  }));
}
