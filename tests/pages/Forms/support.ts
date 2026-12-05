// Local
import { MOCK_FORMS, MOCK_RESPONSES, MOCK_TYPES } from '../../../src/features/forms/services/mock';
import { FormDefinition, FormField, FormResponse, FormType } from '../../../src/features/forms/model/types';

export function formById(id: string): FormDefinition {
  const form = MOCK_FORMS.find((item) => item.id === id);
  if (!form) throw new Error(`Missing mock form ${id}`);
  return form;
}

export function typeById(id: string): FormType {
  const type = MOCK_TYPES.find((item) => item.id === id);
  if (!type) throw new Error(`Missing mock type ${id}`);
  return type;
}

export function fieldById(form: FormDefinition, id: string): FormField {
  const field = form.fields.find((item) => item.id === id);
  if (!field) throw new Error(`Missing mock field ${id}`);
  return field;
}

export function responsesOf(formId: string): FormResponse[] {
  return MOCK_RESPONSES.filter((response) => response.formId === formId);
}
