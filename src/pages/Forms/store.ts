// Local
import { placementFor, promoteWaitlist, uniqueSlug } from './domain';
import { MOCK_FORMS, MOCK_RESPONSES, MOCK_TYPES } from './mock';
import { FormDefinition, FormResponse, FormType, NewResponse } from './types';

const RESERVED_SLUGS = ['novo', 'tipos'];

export interface FormsState {
  types: FormType[];
  forms: FormDefinition[];
  responses: FormResponse[];
}

export function createFormsStore(initial: FormsState) {
  let state = initial;
  const listeners = new Set<() => void>();

  const update = (next: FormsState) => {
    state = next;
    listeners.forEach((listener) => listener());
  };

  return {
    getState: () => state,

    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    saveForm(form: FormDefinition): FormDefinition {
      const taken = [...RESERVED_SLUGS, ...state.forms.filter((item) => item.id !== form.id).map((item) => item.slug)];
      const saved = { ...form, slug: form.slug || uniqueSlug(form.title, taken) };
      const exists = state.forms.some((item) => item.id === form.id);
      const fieldIds = new Set(saved.fields.map((field) => field.id));
      const cleaned = state.responses.map((response) =>
        response.formId === form.id
          ? {
              ...response,
              answers: Object.fromEntries(Object.entries(response.answers).filter(([id]) => fieldIds.has(id))),
            }
          : response,
      );
      update({
        ...state,
        forms: exists ? state.forms.map((item) => (item.id === form.id ? saved : item)) : [saved, ...state.forms],
        responses: promoteWaitlist(saved, cleaned),
      });
      return saved;
    },

    removeForm(formId: string) {
      update({
        ...state,
        forms: state.forms.filter((item) => item.id !== formId),
        responses: state.responses.filter((response) => response.formId !== formId),
      });
    },

    saveType(type: FormType) {
      const exists = state.types.some((item) => item.id === type.id);
      update({
        ...state,
        types: exists ? state.types.map((item) => (item.id === type.id ? type : item)) : [...state.types, type],
      });
    },

    removeType(typeId: string) {
      update({ ...state, types: state.types.filter((item) => item.id !== typeId) });
    },

    submitResponse(form: FormDefinition, data: NewResponse, offeringIds: string[] = []): FormResponse[] {
      const seats = data.partnerName ? 2 : 1;
      const targets: (string | null)[] = form.offerings.length > 0 ? offeringIds : [null];
      const created = targets.reduce<FormResponse[]>((list, offeringId) => {
        const response: FormResponse = {
          ...data,
          id: crypto.randomUUID(),
          formId: form.id,
          offeringId,
          status: placementFor(form, [...state.responses, ...list], offeringId, seats),
          submittedAt: new Date().toISOString(),
        };
        return [...list, response];
      }, []);
      update({ ...state, responses: [...state.responses, ...created] });
      return created;
    },

    removeResponse(responseId: string) {
      const removed = state.responses.find((response) => response.id === responseId);
      const form = state.forms.find((item) => item.id === removed?.formId);
      const remaining = state.responses.filter((response) => response.id !== responseId);
      update({ ...state, responses: form ? promoteWaitlist(form, remaining) : remaining });
    },
  };
}

export const formsStore = createFormsStore({ types: MOCK_TYPES, forms: MOCK_FORMS, responses: MOCK_RESPONSES });
