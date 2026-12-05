// Libs
import { text } from 'bp-kit';
// Local
import { hasOptions, optionsOf } from './fields';
import { activeOfferings } from './forms';
import { answerList } from './responses';
import { AnswerValue, FormDefinition, FormErrors, FormField, FormOffering, FormType, TypeErrors } from './types';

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
