// Local
import { CHOICE_TYPES, FIELD_TYPES, YES_NO_OPTIONS } from './constants';
import { FieldType, FormField } from './types';

export function fieldTypeLabel(type: FieldType): string {
  return FIELD_TYPES.find((item) => item.type === type)?.label ?? type;
}

export function hasOptions(type: FieldType): boolean {
  return CHOICE_TYPES.includes(type);
}

export function optionsOf(field: FormField): string[] {
  if (field.type === 'yesNo') return YES_NO_OPTIONS;
  return field.options.filter((option) => option.trim() !== '');
}

export function isChoiceField(field: FormField): boolean {
  return hasOptions(field.type);
}

export function newField(type: FieldType): FormField {
  return {
    id: crypto.randomUUID(),
    type,
    label: '',
    required: true,
    options: hasOptions(type) ? ['', ''] : [],
  };
}

export function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
