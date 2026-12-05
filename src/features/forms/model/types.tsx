export type FieldType = 'text' | 'textarea' | 'number' | 'yesNo' | 'select' | 'singleChoice' | 'multiChoice';

export type PriceMode = 'none' | 'optional' | 'required';

export type FormStatus = 'scheduled' | 'open' | 'closed';

export type ResponseStatus = 'confirmed' | 'waitlist';

export type AnswerValue = string | string[];

export type ContactKind = 'phone' | 'cpf';

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  options: string[];
}

export interface FormOffering {
  id: string;
  name: string;
  price: number | null;
  spots: number | null;
  enabled: boolean;
}

export interface FormDefinition {
  id: string;
  slug: string;
  typeId: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  allowPartner: boolean;
  spots: number | null;
  price: number | null;
  offerings: FormOffering[];
  fields: FormField[];
}

export interface FormType {
  id: string;
  name: string;
  title: string;
  description: string;
  withSpots: boolean;
  withOfferings: boolean;
  offerings: FormOffering[];
  priceMode: PriceMode;
  allowPartner: boolean;
  fields: FormField[];
}

export interface FormPerson {
  name: string;
  phone: string;
  cpf: string;
  email: string;
  spouseName: string | null;
}

export interface FormResponse {
  id: string;
  formId: string;
  person: FormPerson;
  isMember: boolean;
  partnerName: string | null;
  offeringId: string | null;
  answers: Record<string, AnswerValue>;
  status: ResponseStatus;
  submittedAt: string;
}

export type NewResponse = Omit<FormResponse, 'id' | 'formId' | 'offeringId' | 'status' | 'submittedAt'>;

export interface TypeErrors {
  name?: string;
  offerings?: string;
  fields: Record<string, string>;
}

export interface FormErrors {
  title?: string;
  dates?: string;
  spots?: string;
  price?: string;
  offerings?: string;
  fields: Record<string, string>;
}

export interface ChoiceTotal {
  option: string;
  count: number;
}

export interface FormsState {
  types: FormType[];
  forms: FormDefinition[];
  responses: FormResponse[];
}
