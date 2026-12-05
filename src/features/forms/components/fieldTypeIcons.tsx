// Libs
import { AlignLeft, ChevronsUpDown, CircleDot, Hash, ListChecks, LucideIcon, ToggleLeft, Type } from 'lucide-react';
// Local
import { FieldType } from '../model/types';

export const FIELD_TYPE_ICONS: Record<FieldType, LucideIcon> = {
  text: Type,
  textarea: AlignLeft,
  number: Hash,
  yesNo: ToggleLeft,
  singleChoice: CircleDot,
  multiChoice: ListChecks,
  select: ChevronsUpDown,
};
