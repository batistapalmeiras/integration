// Libs
import { maskCEP } from 'bp-kit';
// Local
import { MemberProfile } from '../../../shared/domain/memberRecords';

const joinFilled = (parts: string[], separator: string) =>
  parts
    .map((part) => part.trim())
    .filter(Boolean)
    .join(separator);

export function addressLines(record: MemberProfile): string[] {
  const street = joinFilled([record.addressStreet, record.addressNumber], ', ');
  const city = joinFilled([record.addressCity, record.addressState], '/');
  const zip = record.addressZip.trim() && `CEP ${maskCEP(record.addressZip)}`;
  const reference = record.addressReference.trim() && `Referência: ${record.addressReference.trim()}`;
  return [
    joinFilled([street, record.addressComplement], ' – '),
    joinFilled([record.addressNeighborhood, city], ' · '),
    zip,
    reference,
  ].filter(Boolean);
}
