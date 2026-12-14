// Local
import { MemberProfile, MemberRecord } from '../../../shared/domain/memberRecords';

type FieldKind =
  | { kind: 'text'; placeholder?: string; maxLength?: number; numeric?: boolean; mask?: 'cpf' }
  | { kind: 'zip' }
  | { kind: 'phone' }
  | { kind: 'email' }
  | { kind: 'date' }
  | { kind: 'textarea'; rows: number }
  | { kind: 'select'; labels: Record<string, string>; emptyLabel?: string; searchable?: boolean }
  | { kind: 'council' };

export type RecordField = { name: keyof MemberRecord; label: string; wide?: boolean } & FieldKind;

export interface RecordSection {
  id: string;
  title: string;
  fields: RecordField[];
  summary?: (record: MemberProfile) => string[];
}
