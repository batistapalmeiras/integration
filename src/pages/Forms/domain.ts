// Libs
import { onlyDigits, text } from 'bp-kit';
// Local
import {
  AnswerValue,
  ContactKind,
  FieldType,
  FormDefinition,
  FormErrors,
  FormField,
  FormOffering,
  FormPerson,
  FormResponse,
  FormStatus,
  FormType,
  PriceMode,
  ResponseStatus,
  TypeErrors,
} from './types';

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

const DEFAULT_SPOTS = 20;

const YES_NO_OPTIONS = ['Sim', 'Não'];

const CHOICE_TYPES: FieldType[] = ['select', 'singleChoice', 'multiChoice'];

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

export function formStatus(form: FormDefinition, today: string): FormStatus {
  if (today < form.startDate) return 'scheduled';
  if (today > form.endDate) return 'closed';
  return 'open';
}

export function seatsOf(response: FormResponse): number {
  return response.partnerName ? 2 : 1;
}

export function responsesOf(responses: FormResponse[], formId: string): FormResponse[] {
  return responses.filter((response) => response.formId === formId);
}

function withStatus(responses: FormResponse[], status: ResponseStatus): FormResponse[] {
  return responses
    .filter((response) => response.status === status)
    .sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
}

export function confirmedResponses(responses: FormResponse[]): FormResponse[] {
  return withStatus(responses, 'confirmed');
}

export function waitlistResponses(responses: FormResponse[]): FormResponse[] {
  return withStatus(responses, 'waitlist');
}

export function sumSeats(responses: FormResponse[]): number {
  return responses.reduce((total, response) => total + seatsOf(response), 0);
}

export function activeOfferings(form: FormDefinition): FormOffering[] {
  return form.offerings.filter((offering) => offering.enabled);
}

export function hasLimit(form: FormDefinition): boolean {
  return form.spots !== null || activeOfferings(form).some((offering) => offering.spots !== null);
}

function limitFor(form: FormDefinition, offeringId: string | null): number | null {
  if (offeringId === null) return form.spots;
  return form.offerings.find((offering) => offering.id === offeringId)?.spots ?? null;
}

export function offeringResponses(responses: FormResponse[], offeringId: string | null): FormResponse[] {
  return responses.filter((response) => response.offeringId === offeringId);
}

function spotsLeft(limit: number | null, responses: FormResponse[]): number | null {
  if (limit === null) return null;
  return Math.max(limit - sumSeats(confirmedResponses(responses)), 0);
}

function canConfirm(limit: number | null, responses: FormResponse[], seats: number): boolean {
  const left = spotsLeft(limit, responses);
  return left === null || left >= seats;
}

export function placementFor(
  form: FormDefinition,
  responses: FormResponse[],
  offeringId: string | null,
  seats: number,
): ResponseStatus {
  const scoped = offeringResponses(responsesOf(responses, form.id), offeringId);
  if (waitlistResponses(scoped).length > 0) return 'waitlist';
  return canConfirm(limitFor(form, offeringId), scoped, seats) ? 'confirmed' : 'waitlist';
}

export function promoteWaitlist(form: FormDefinition, allResponses: FormResponse[]): FormResponse[] {
  const formResponses = responsesOf(allResponses, form.id);
  const promoted = new Set<string>();
  const scopes = form.offerings.length > 0 ? form.offerings.map((offering) => offering.id) : [null];
  for (const offeringId of scopes) {
    const scoped = offeringResponses(formResponses, offeringId);
    let left = spotsLeft(limitFor(form, offeringId), scoped);
    if (left === null) continue;
    for (const response of waitlistResponses(scoped)) {
      if (seatsOf(response) > left) break;
      left -= seatsOf(response);
      promoted.add(response.id);
    }
  }
  return allResponses.map((response) => (promoted.has(response.id) ? { ...response, status: 'confirmed' } : response));
}

export function waitlistPosition(responses: FormResponse[], responseId: string): number {
  const target = responses.find((response) => response.id === responseId);
  if (!target) return 0;
  const queue = waitlistResponses(offeringResponses(responses, target.offeringId));
  return queue.findIndex((response) => response.id === responseId) + 1;
}

export function offeringsTotal(form: FormDefinition, offeringIds: string[]): number {
  return form.offerings
    .filter((offering) => offeringIds.includes(offering.id))
    .reduce((total, offering) => total + (offering.price ?? 0), 0);
}

export function answerList(value: AnswerValue | undefined): string[] {
  if (value === undefined || value === '') return [];
  return Array.isArray(value) ? value : [value];
}

export function formatAnswer(value: AnswerValue | undefined): string {
  const list = answerList(value);
  return list.length > 0 ? list.join(', ') : '—';
}

export interface ChoiceTotal {
  option: string;
  count: number;
}

export function choiceTotals(field: FormField, responses: FormResponse[]): ChoiceTotal[] {
  const confirmed = confirmedResponses(responses);
  return optionsOf(field).map((option) => ({
    option,
    count: confirmed.filter((response) => answerList(response.answers[field.id]).includes(option)).length,
  }));
}

export function findPerson(people: FormPerson[], kind: ContactKind, value: string): FormPerson | undefined {
  const digits = onlyDigits(value);
  if (digits === '') return undefined;
  return people.find((person) => onlyDigits(person[kind]) === digits);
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

function cloneFields(fields: FormField[]): FormField[] {
  return fields.map((field) => ({ ...field, id: crypto.randomUUID(), options: [...field.options] }));
}

export function emptyType(): FormType {
  return { id: crypto.randomUUID(), name: '', title: '', description: '', withSpots: false, withOfferings: false, offerings: [], priceMode: 'none', allowPartner: false, fields: [] };
}

export function typeOf(types: FormType[], typeId: string): FormType | undefined {
  return types.find((type) => type.id === typeId);
}

export function formsUsingType(forms: FormDefinition[], typeId: string): FormDefinition[] {
  return forms.filter((form) => form.typeId === typeId);
}

export function emptyOffering(): FormOffering {
  return { id: crypto.randomUUID(), name: '', price: null, spots: DEFAULT_SPOTS, enabled: true };
}

function cloneOfferings(offerings: FormOffering[]): FormOffering[] {
  return offerings.length === 0 ? [emptyOffering()] : offerings.map((offering) => ({ ...offering, id: crypto.randomUUID() }));
}

export function emptyForm(type: FormType): FormDefinition {
  return {
    id: crypto.randomUUID(),
    slug: '',
    typeId: type.id,
    title: type.title,
    description: type.description,
    startDate: '',
    endDate: '',
    allowPartner: type.allowPartner,
    spots: type.withSpots ? DEFAULT_SPOTS : null,
    price: null,
    offerings: type.withOfferings ? cloneOfferings(type.offerings) : [],
    fields: cloneFields(type.fields),
  };
}

export function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function slugify(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function uniqueSlug(title: string, taken: string[]): string {
  const base = slugify(title) || 'formulario';
  if (!taken.includes(base)) return base;
  let suffix = 2;
  while (taken.includes(`${base}-${suffix}`)) suffix += 1;
  return `${base}-${suffix}`;
}

function offeringInvalid(offering: FormOffering): boolean {
  return (
    offering.name.trim() === '' ||
    offering.spots === null ||
    offering.spots < 1 ||
    offering.price === null ||
    offering.price < 0
  );
}

function fieldError(field: FormField): string | undefined {
  if (field.label.trim() === '') return 'Escreva a pergunta';
  if (hasOptions(field.type) && optionsOf(field).length < 2) return 'Adicione pelo menos 2 opções';
  return undefined;
}

function validateFields(fields: FormField[]): Record<string, string> {
  return Object.fromEntries(
    fields.flatMap((field) => {
      const message = fieldError(field);
      return message ? [[field.id, message]] : [];
    }),
  );
}

export function validateType(type: FormType): TypeErrors {
  const errors: TypeErrors = { fields: validateFields(type.fields) };
  if (type.name.trim() === '') errors.name = text.validation.required('o nome');
  if (type.withOfferings && type.offerings.length === 0) errors.offerings = 'Cadastre pelo menos um curso';
  else if (type.withOfferings && type.offerings.some(offeringInvalid)) errors.offerings = 'Cada curso precisa de nome, vagas e valor';
  return errors;
}

export function validateForm(form: FormDefinition, type: FormType | undefined): FormErrors {
  const errors: FormErrors = { fields: validateFields(form.fields) };
  if (form.title.trim() === '') errors.title = text.validation.required('o título');
  if (form.startDate === '' || form.endDate === '') errors.dates = 'Informe o início e o fim';
  else if (form.endDate < form.startDate) errors.dates = 'O fim deve ser depois do início';
  if (type?.withOfferings) {
    const active = activeOfferings(form);
    if (active.length === 0) errors.offerings = 'Marque pelo menos um curso para aparecer no formulário';
    else if (active.some(offeringInvalid)) errors.offerings = 'Cada curso marcado precisa de nome, vagas e valor';
  }
  if (type?.withSpots && (form.spots === null || form.spots < 1)) errors.spots = 'Informe o número de vagas';
  if (type?.priceMode === 'required' && (form.price === null || form.price <= 0)) errors.price = 'Informe o valor';
  return errors;
}

export function hasErrors(errors: FormErrors | TypeErrors): boolean {
  const { fields, ...single } = errors;
  return Object.keys(fields).length > 0 || Object.values(single).some(Boolean);
}

export function missingRequired(fields: FormField[], answers: Record<string, AnswerValue>): Record<string, string> {
  return Object.fromEntries(
    fields
      .filter((field) => field.required && answerList(answers[field.id]).length === 0)
      .map((field) => [field.id, 'Responda esta pergunta']),
  );
}
