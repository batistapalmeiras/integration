// Local
import { MOCK_FORMS, MOCK_PEOPLE, MOCK_RESPONSES, MOCK_TYPES } from '../../../src/features/forms/services/mock';
import { createFormsStore } from '../../../src/features/forms/services/store';
import { NewResponse } from '../../../src/features/forms/model/types';
import { formById, typeById } from './support';

const COUPLES = formById('form-couples');
const BAPTISM = formById('form-baptism');

const OFFERINGS = ['off-couples', 'off-finance'];

const answer = (partnerName: string | null): NewResponse => ({
  person: MOCK_PEOPLE[0],
  isMember: true,
  partnerName,
  answers: {},
});

function freshStore() {
  return createFormsStore({ types: MOCK_TYPES, forms: MOCK_FORMS, responses: MOCK_RESPONSES });
}

describe('formsStore', () => {
  it('puts a response in the waitlist when the course is full', () => {
    const store = freshStore();
    expect(store.submitResponse(COUPLES, answer(null), ['off-couples'])[0].status).toBe('waitlist');
  });

  it('creates one response per chosen course, each placed by its own spots', () => {
    const store = freshStore();
    const created = store.submitResponse(COUPLES, answer(null), OFFERINGS);
    expect(created.map((response) => [response.offeringId, response.status])).toEqual([
      ['off-couples', 'waitlist'],
      ['off-finance', 'confirmed'],
    ]);
  });

  it('confirms a response on a form without limits and notifies subscribers', () => {
    const store = freshStore();
    const listener = vi.fn();
    store.subscribe(listener);
    expect(store.submitResponse(BAPTISM, answer('Cônjuge'))[0].status).toBe('confirmed');
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('promotes the waitlist in order when a removed response frees enough spots', () => {
    const store = freshStore();
    store.removeResponse('form-couples-1');
    const statuses = (ids: string[]) =>
      ids.map((id) => store.getState().responses.find((response) => response.id === id)?.status);
    expect(statuses(['form-couples-7', 'form-couples-8'])).toEqual(['confirmed', 'waitlist']);
  });

  it('keeps the waitlist untouched when the freed spots do not fit the next response', () => {
    const store = freshStore();
    store.removeResponse('form-couples-5');
    expect(store.getState().responses.find((response) => response.id === 'form-couples-7')?.status).toBe('waitlist');
  });

  it('gives a new form a unique slug that never collides with the new-form route', () => {
    const store = freshStore();
    const first = store.saveForm({ ...BAPTISM, id: 'copy-1', slug: '', title: 'Novo' });
    const second = store.saveForm({ ...BAPTISM, id: 'copy-2', slug: '', title: 'Batismo 28/11' });
    expect(first.slug).toBe('novo-2');
    expect(second.slug).toBe('batismo-28-11-2');
  });

  it('drops the answers of a removed question when the form is saved', () => {
    const store = freshStore();
    store.saveForm({ ...BAPTISM, fields: BAPTISM.fields.filter((field) => field.id !== 'notes') });
    const answered = store.getState().responses.filter((response) => 'notes' in response.answers);
    expect(answered).toHaveLength(0);
  });

  it('removes the responses together with their form', () => {
    const store = freshStore();
    store.removeForm(COUPLES.id);
    expect(store.getState().responses.some((response) => response.formId === COUPLES.id)).toBe(false);
  });

  it('saves, edits and removes types', () => {
    const store = freshStore();
    const created = { ...typeById('type-party'), id: 'type-new', name: 'Retiro' };
    store.saveType(created);
    expect(store.getState().types.at(-1)?.name).toBe('Retiro');
    store.saveType({ ...created, name: 'Retiro de jovens' });
    expect(store.getState().types.filter((type) => type.id === 'type-new')).toHaveLength(1);
    store.removeType('type-new');
    expect(store.getState().types.some((type) => type.id === 'type-new')).toBe(false);
  });

  it('keeps the tipos route free of form slugs', () => {
    const store = freshStore();
    expect(store.saveForm({ ...BAPTISM, id: 'copy-3', slug: '', title: 'Tipos' }).slug).toBe('tipos-2');
  });
});
