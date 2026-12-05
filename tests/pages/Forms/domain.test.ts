// Local
import { choiceTotals, findPerson, placementFor, waitlistPosition } from '../../../src/features/forms/model/responses';
import { emptyForm, formsUsingType, formStatus, uniqueSlug } from '../../../src/features/forms/model/forms';
import { moveItem, newField } from '../../../src/features/forms/model/fields';
import { validateForm, validateType } from '../../../src/features/forms/model/validation';
import { MOCK_FORMS, MOCK_PEOPLE } from '../../../src/features/forms/services/mock';
import { FormDefinition } from '../../../src/features/forms/model/types';
import { fieldById, formById, responsesOf, typeById } from './support';

const COUPLES = formById('form-couples');
const BAPTISM = formById('form-baptism');
const COURSE = typeById('type-course');
const BAPTISM_TYPE = typeById('type-baptism');

describe('formStatus', () => {
  const form: FormDefinition = { ...emptyForm(BAPTISM_TYPE), startDate: '2026-11-10', endDate: '2026-11-20' };

  it('follows the period', () => {
    expect(formStatus(form, '2026-11-09')).toBe('scheduled');
    expect(formStatus(form, '2026-11-10')).toBe('open');
    expect(formStatus(form, '2026-11-20')).toBe('open');
    expect(formStatus(form, '2026-11-21')).toBe('closed');
  });
});

describe('placement', () => {
  it('sends new answers to the waitlist once the spots are gone', () => {
    expect(placementFor(COUPLES, responsesOf(COUPLES.id), 'off-couples', 1)).toBe('waitlist');
  });

  it('counts the spots of each course apart', () => {
    expect(placementFor(COUPLES, responsesOf(COUPLES.id), 'off-finance', 2)).toBe('confirmed');
  });

  it('keeps the queue fair even when a single spot would fit', () => {
    const freed = responsesOf(COUPLES.id).filter((response) => response.id !== 'form-couples-5');
    expect(placementFor(COUPLES, freed, 'off-couples', 1)).toBe('waitlist');
  });

  it('confirms everyone when the form has no spot limit', () => {
    expect(placementFor(BAPTISM, responsesOf(BAPTISM.id), null, 2)).toBe('confirmed');
  });

  it('numbers the waitlist in order of arrival', () => {
    const responses = responsesOf(COUPLES.id);
    expect(waitlistPosition(responses, 'form-couples-7')).toBe(1);
    expect(waitlistPosition(responses, 'form-couples-8')).toBe(2);
  });
});

describe('choiceTotals', () => {
  it('counts only confirmed answers for each option', () => {
    const totals = choiceTotals(fieldById(BAPTISM, 'bring'), responsesOf(BAPTISM.id));
    expect(totals.find((total) => total.option === 'Bolo')?.count).toBe(2);
  });
});

describe('validateForm', () => {
  it('asks for title, period and the spots of a form with a limit', () => {
    const limited = { ...BAPTISM_TYPE, withSpots: true };
    const errors = validateForm({ ...emptyForm(limited), title: '', spots: null }, limited);
    expect(errors.title).toBeDefined();
    expect(errors.dates).toBeDefined();
    expect(errors.spots).toBeDefined();
  });

  it('asks every marked course for a name, spots and price', () => {
    const base = { ...emptyForm(COURSE), title: 'Cursos', startDate: '2026-11-01', endDate: '2026-11-02' };
    const filled = { id: 'a', name: 'Finanças', spots: 10, price: 60, enabled: true };
    expect(validateForm({ ...base, offerings: [] }, COURSE).offerings).toBeDefined();
    expect(validateForm({ ...base, offerings: [{ ...filled, enabled: false }] }, COURSE).offerings).toBeDefined();
    expect(validateForm({ ...base, offerings: [filled] }, COURSE).offerings).toBeUndefined();
    expect(validateForm({ ...base, offerings: [{ ...filled, price: null }] }, COURSE).offerings).toBeDefined();
  });

  it('ignores an unmarked course that is still incomplete', () => {
    const base = { ...emptyForm(COURSE), title: 'Cursos', startDate: '2026-11-01', endDate: '2026-11-02' };
    const ready = { id: 'a', name: 'Finanças', spots: 10, price: 60, enabled: true };
    const draft = { id: 'b', name: '', spots: null, price: null, enabled: false };
    expect(validateForm({ ...base, offerings: [ready, draft] }, COURSE).offerings).toBeUndefined();
  });

  it('rejects a choice question with fewer than two options', () => {
    const field = { ...newField('singleChoice'), label: 'Modelo', options: ['Único', ''] };
    const errors = validateForm({ ...emptyForm(BAPTISM_TYPE), title: 'Teste', startDate: '2026-11-01', endDate: '2026-11-02', fields: [field] }, BAPTISM_TYPE);
    expect(errors.fields[field.id]).toBeDefined();
  });

  it('accepts a complete form', () => {
    const field = { ...newField('text'), label: 'Apelido' };
    const errors = validateForm({ ...emptyForm(BAPTISM_TYPE), title: 'Teste', startDate: '2026-11-01', endDate: '2026-11-02', fields: [field] }, BAPTISM_TYPE);
    expect(errors).toEqual({ fields: {} });
  });
});

describe('emptyForm', () => {
  it('starts with the title and description of the type', () => {
    const form = emptyForm(BAPTISM_TYPE);
    expect(form.title).toBe(BAPTISM_TYPE.title);
    expect(form.description).toBe(BAPTISM_TYPE.description);
    expect(form.title).not.toBe('');
  });
});

describe('price', () => {
  const SHIRT = typeById('type-shirt');
  const filled = { title: 'Camisas', startDate: '2026-11-01', endDate: '2026-11-02' };

  it('is required for a type that demands it', () => {
    expect(validateForm({ ...emptyForm(SHIRT), ...filled, price: null }, SHIRT).price).toBeDefined();
    expect(validateForm({ ...emptyForm(SHIRT), ...filled, price: 0 }, SHIRT).price).toBeDefined();
    expect(validateForm({ ...emptyForm(SHIRT), ...filled, price: 45 }, SHIRT).price).toBeUndefined();
  });

  it('is never asked from a type that does not charge or leaves it optional', () => {
    expect(validateForm({ ...emptyForm(COURSE), ...filled, price: null }, COURSE).price).toBeUndefined();
    expect(validateForm({ ...emptyForm(BAPTISM_TYPE), ...filled, price: null }, BAPTISM_TYPE).price).toBeUndefined();
  });
});

describe('emptyForm with courses', () => {
  it('starts from the courses of the church, each one marked and with its own id', () => {
    const form = emptyForm(COURSE);
    expect(form.offerings.map((offering) => offering.name)).toEqual(COURSE.offerings.map((offering) => offering.name));
    expect(form.offerings.every((offering) => offering.enabled)).toBe(true);
    expect(form.offerings.some((offering) => COURSE.offerings.some((original) => original.id === offering.id))).toBe(false);
  });
});

describe('slugs', () => {
  it('avoids the slugs already taken', () => {
    expect(uniqueSlug('Batismo', ['batismo', 'batismo-2'])).toBe('batismo-3');
  });
});

describe('findPerson', () => {
  it('matches a phone or a CPF regardless of the mask', () => {
    expect(findPerson(MOCK_PEOPLE, 'phone', '11988881001')?.name).toBe('Maria Helena Souza');
    expect(findPerson(MOCK_PEOPLE, 'cpf', '529.982.247-25')?.name).toBe('João Pedro Lima');
    expect(findPerson(MOCK_PEOPLE, 'cpf', '')).toBeUndefined();
  });
});

describe('moveItem', () => {
  it('swaps neighbours and ignores moves past the edges', () => {
    expect(moveItem(['a', 'b', 'c'], 1, -1)).toEqual(['b', 'a', 'c']);
    expect(moveItem(['a', 'b', 'c'], 0, -1)).toEqual(['a', 'b', 'c']);
    expect(moveItem(['a', 'b', 'c'], 2, 1)).toEqual(['a', 'b', 'c']);
  });
});

describe('types', () => {
  it('requires a name and valid questions', () => {
    const broken = { ...newField('select'), label: 'Tamanho', options: ['P', ''] };
    const errors = validateType({ ...BAPTISM_TYPE, name: ' ', fields: [broken] });
    expect(errors.name).toBeDefined();
    expect(errors.fields[broken.id]).toBeDefined();
  });

  it('finds the forms that use a type', () => {
    expect(formsUsingType(MOCK_FORMS, 'type-course').map((form) => form.id)).toEqual(['form-couples']);
  });
});
