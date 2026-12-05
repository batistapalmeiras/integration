// Libs
import { onlyDigits } from 'bp-kit';
// Local
import { optionsOf } from './fields';
import { AnswerValue, ChoiceTotal, ContactKind, FormDefinition, FormField, FormPerson, FormResponse, ResponseStatus } from './types';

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
