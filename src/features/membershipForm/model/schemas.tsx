// Libs
import { isCompletePhone, isValidCpf, onlyDigits, text } from 'bp-kit';
import { z } from 'zod';
// Local
import { todayKey } from '../../../shared/domain/dates';
import { PROFESSIONS } from '../../../shared/domain/memberRecords';
import { BAPTISM_CHURCH } from '../../../shared/domain/signupAnswers';
import { choice, isEmail } from '../../../shared/lib/validation';

const required = (what: string) => z.string().refine((value) => value.trim() !== '', text.validation.required(what));

const whenFilled = (check: (value: string) => boolean) => (value: string) => value.trim() === '' || check(value);

function pastDate(value: string): boolean {
  return value >= '1900-01-01' && value <= todayKey();
}

const personalSchema = z.object({
  name: required('seu nome completo').refine(
    whenFilled((value) => value.trim().split(/\s+/).length >= 2),
    'Informe seu nome completo, com sobrenome',
  ),
  gender: choice(['male', 'female'], 'Selecione o sexo'),
  cpf: required('seu CPF').refine(whenFilled(isValidCpf), text.validation.cpfInvalid),
  birthDate: required('sua data de nascimento').refine(whenFilled(pastDate), 'Escolha uma data que já passou.'),
  maritalStatus: choice(['single', 'married', 'divorced', 'widowed', 'stable_union'], 'Selecione o estado civil'),
  profession: choice(PROFESSIONS, 'Selecione a profissão'),
});

const phoneEmailSchema = (optionalPhone: boolean) =>
  z.object({
    phone: z
      .string()
      .refine(
        (value) => (optionalPhone && value === '') || isCompletePhone(value),
        optionalPhone ? text.validation.phoneIncomplete : text.validation.required('um telefone válido'),
      ),
    email: required('seu e-mail').refine(whenFilled(isEmail), text.validation.emailInvalid),
  });

const addressSchema = z.object({
  zip: required('o CEP').refine(
    whenFilled((value) => onlyDigits(value).length === 8),
    'O CEP tem 8 dígitos',
  ),
  street: required('a rua'),
  number: required('o número'),
  complement: z.string(),
  neighborhood: required('o bairro'),
  city: required('a cidade'),
  state: required('o estado').refine(
    whenFilled((value) => /^[A-Za-z]{2}$/.test(value.trim())),
    'Use a sigla, ex.: MG',
  ),
});

const contactSchema = (optionalPhone: boolean) => phoneEmailSchema(optionalPhone).extend(addressSchema.shape);

const photoFrameSchema = z.object({
  imageWidth: z.number(),
  imageHeight: z.number(),
  viewport: z.number(),
  zoom: z.number(),
  offsetX: z.number(),
  offsetY: z.number(),
});

const photoSchema = z.object({
  photo: z
    .object({ source: z.string(), frame: photoFrameSchema })
    .nullable()
    .refine((photo) => photo !== null && photo.source !== '', 'Escolha sua foto para continuar.'),
});

const journeySchema = z
  .object({
    entryType: choice(['baptism', 'transfer_letter', 'acclamation', 'reconciliation'], 'Selecione uma das formas'),
    baptismChurch: z.string(),
    lastChurch: required('o nome da igreja'),
  })
  .refine((values) => values.entryType === 'baptism' || values.baptismChurch.trim() !== '', {
    message: text.validation.required(BAPTISM_CHURCH),
    path: ['baptismChurch'],
    when: () => true,
  });

const statuteSchema = z.object({
  statuteAgreed: z.boolean().refine((agreed) => agreed, 'É necessário concordar com o Estatuto para continuar.'),
});

const serveSchema = z
  .object({
    wantsToServe: choice(['yes', 'no'], 'Selecione uma opção'),
    ministryInterests: z.array(z.string()),
    wantsSmallGroup: choice(['yes', 'not_now', 'already'], 'Selecione uma opção'),
    smallGroupId: z.string(),
    secretSociety: choice(['yes', 'no'], 'Selecione uma opção'),
    secretSocietyName: z.string(),
    membershipNote: z.string(),
  })
  .refine((values) => values.ministryInterests.length <= 3, {
    message: 'Selecione no máximo 3 ministérios',
    path: ['ministryInterests'],
    when: () => true,
  })
  .refine((values) => values.wantsToServe !== 'yes' || values.ministryInterests.length > 0, {
    message: 'Selecione ao menos 1 ministério',
    path: ['ministryInterests'],
    when: () => true,
  })
  .refine((values) => values.wantsSmallGroup !== 'already' || values.smallGroupId !== '', {
    message: 'Selecione o PG que você frequenta',
    path: ['smallGroupId'],
    when: () => true,
  })
  .refine((values) => values.secretSociety !== 'yes' || values.secretSocietyName.trim() !== '', {
    message: 'Conte qual é',
    path: ['secretSocietyName'],
    when: () => true,
  });

export type StepSchema = z.ZodType<Record<string, unknown>, Record<string, unknown>>;

export function stepSchemas(optionalPhone: boolean): StepSchema[] {
  return [personalSchema, photoSchema, contactSchema(optionalPhone), journeySchema, statuteSchema, serveSchema];
}

export const memberUpdateSchemas: Record<'personal' | 'contact' | 'address' | 'profession', StepSchema> = {
  personal: personalSchema,
  contact: phoneEmailSchema(false),
  address: addressSchema,
  profession: personalSchema.pick({ profession: true }),
};
