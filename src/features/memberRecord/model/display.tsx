// Local
import { CouncilDate } from '../../../shared/domain/councils';
import { formatDate } from '../../../shared/domain/dates';
import { MemberRecord } from '../../../shared/domain/memberRecords';
import { MEMBER_RECORD_SECTIONS } from './constants';
import { RecordField } from './types';

export function displayValue(record: Partial<MemberRecord>, field: RecordField, councils: CouncilDate[] = []): string {
  const value = record[field.name];
  if (!value) return '';

  if (field.kind === 'council') {
    const council = councils.find((item) => item.id === value);
    return council ? formatDate(council.meetingDate) : '';
  }

  if (field.kind === 'date') return formatDate(value);
  if (field.kind === 'select') return field.labels[value] ?? '';
  return value;
}

const camelCase = (column: string) => column.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase());

const FIELD_LABELS: Record<string, string> = Object.fromEntries(
  MEMBER_RECORD_SECTIONS.flatMap((section) => section.fields.map((field) => [field.name, field.label])),
);

const COLUMN_LABELS: Record<string, string> = {
  registration_confirmed_at: 'Cadastro confirmado',
  member_update_at: 'Atualização cadastral',
};

export const recordFieldLabel = (column: string): string =>
  COLUMN_LABELS[column] ?? FIELD_LABELS[camelCase(column)] ?? column;
