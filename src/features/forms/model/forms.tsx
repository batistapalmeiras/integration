// Local
import { slugify } from '../../../shared/lib/pathFilters';
import { DEFAULT_SPOTS } from './constants';
import { FormDefinition, FormField, FormOffering, FormStatus, FormType } from './types';

export function formStatus(form: FormDefinition, today: string): FormStatus {
  if (today < form.startDate) return 'scheduled';
  if (today > form.endDate) return 'closed';
  return 'open';
}

export function activeOfferings(form: FormDefinition): FormOffering[] {
  return form.offerings.filter((offering) => offering.enabled);
}

export function hasLimit(form: FormDefinition): boolean {
  return form.spots !== null || activeOfferings(form).some((offering) => offering.spots !== null);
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

function cloneFields(fields: FormField[]): FormField[] {
  return fields.map((field) => ({ ...field, id: crypto.randomUUID(), options: [...field.options] }));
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

export function uniqueSlug(title: string, taken: string[]): string {
  const base = slugify(title) || 'formulario';
  if (!taken.includes(base)) return base;
  let suffix = 2;
  while (taken.includes(`${base}-${suffix}`)) suffix += 1;
  return `${base}-${suffix}`;
}
