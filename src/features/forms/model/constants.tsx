// Local
import { FieldType, FormStatus, PriceMode } from './types';

export const PRICE_MODE_LABELS: Record<PriceMode, string> = {
  none: 'Não cobra',
  optional: 'Opcional',
  required: 'Obrigatório',
};

export const STATUS_LABELS: Record<FormStatus, string> = {
  scheduled: 'Agendado',
  open: 'Aberto',
  closed: 'Encerrado',
};

export const FIELD_TYPES: { type: FieldType; label: string; hint: string }[] = [
  { type: 'text', label: 'Texto curto', hint: 'Uma linha, como um nome ou apelido' },
  { type: 'textarea', label: 'Texto longo', hint: 'Observações e respostas maiores' },
  { type: 'number', label: 'Número', hint: 'Quantidades e idades' },
  { type: 'yesNo', label: 'Sim ou não', hint: 'Confirmações rápidas' },
  { type: 'singleChoice', label: 'Escolha única', hint: 'Uma opção entre várias' },
  { type: 'multiChoice', label: 'Múltipla escolha', hint: 'Marcar várias opções' },
  { type: 'select', label: 'Lista suspensa', hint: 'Muitas opções em pouco espaço' },
];

export const DEFAULT_SPOTS = 20;

export const YES_NO_OPTIONS = ['Sim', 'Não'];

export const CHOICE_TYPES: FieldType[] = ['select', 'singleChoice', 'multiChoice'];

export const RESERVED_SLUGS = ['novo', 'tipos'];
