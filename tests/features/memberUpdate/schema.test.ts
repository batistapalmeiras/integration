// Local
import { memberUpdateSchemas } from '../../../src/features/membershipForm/model/schemas';

const filled = {
  name: 'Ana Lima',
  gender: 'female',
  cpf: '529.982.247-25',
  birthDate: '1990-05-10',
  maritalStatus: 'single',
  profession: 'dentist',
  phone: '(31) 99999-8888',
  email: 'ana@example.com',
  zip: '30110-000',
  street: 'Rua A',
  number: '10',
  complement: '',
  neighborhood: 'Centro',
  city: 'Belo Horizonte',
  state: 'MG',
};

const both = (values: Record<string, unknown>) =>
  Object.values(memberUpdateSchemas).every((schema) => schema.safeParse(values).success);

describe('member update schema', () => {
  it('accepts the complete data', () => {
    expect(both(filled)).toBe(true);
  });

  it('requires the phone', () => {
    expect(both({ ...filled, phone: '' })).toBe(false);
  });

  it('rejects an incomplete phone', () => {
    expect(both({ ...filled, phone: '(31) 9999' })).toBe(false);
  });

  it('asks for the personal data and the address', () => {
    expect(both({ ...filled, name: 'Ana' })).toBe(false);
    expect(both({ ...filled, street: '' })).toBe(false);
    expect(both({ ...filled, email: '' })).toBe(false);
  });
});

describe('member update profession step', () => {
  it('only asks for a profession from the list', () => {
    expect(memberUpdateSchemas.profession.safeParse({ profession: '' }).success).toBe(false);
    expect(memberUpdateSchemas.profession.safeParse({ profession: 'dentist' }).success).toBe(true);
  });
});
