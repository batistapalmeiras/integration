// Local
import { SavedMemberData } from '../../../src/domain/memberUpdate';
import { prefilledValues, toUpdateAnswers } from '../../../src/features/memberUpdate/model/form';

const saved: SavedMemberData = {
  name: 'Ana Lima',
  gender: 'female',
  birthDate: '1990-05-10',
  maritalStatus: 'married',
  profession: 'dentist',
  phone: '31999998888',
  email: 'ana@example.com',
  zip: '30110000',
  street: 'Rua A',
  number: '10',
  complement: '',
  neighborhood: 'Centro',
  city: 'Belo Horizonte',
  state: 'MG',
  confirmed: false,
};

describe('member update prefilled form', () => {
  it('fills the form with what is already registered, masked like the form fields', () => {
    const values = prefilledValues('52998224725', saved);

    expect(values).toMatchObject({
      name: 'Ana Lima',
      cpf: '529.982.247-25',
      gender: 'female',
      maritalStatus: 'married',
      profession: 'dentist',
      phone: '(31) 99999-8888',
      zip: '30110-000',
      city: 'Belo Horizonte',
    });
  });

  it('leaves empty what is not registered yet', () => {
    const values = prefilledValues('52998224725', { ...saved, gender: '', maritalStatus: '', profession: '', phone: '' });

    expect(values).toMatchObject({ gender: '', maritalStatus: '', profession: '', phone: '' });
  });

  it('sends the answers without the church life fields or a photo', () => {
    const answers = toUpdateAnswers(prefilledValues('52998224725', saved));

    expect(Object.keys(answers).sort()).toEqual(
      [
        'birthDate', 'cpf', 'city', 'complement', 'email', 'gender', 'maritalStatus', 'name', 'neighborhood',
        'number', 'phone', 'profession', 'state', 'street', 'zip',
      ].sort(),
    );
  });
});
