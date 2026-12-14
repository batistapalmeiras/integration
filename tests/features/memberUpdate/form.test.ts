// Local
import { SavedMemberData } from '../../../src/shared/domain/memberUpdate';
import { EMPTY_MEMBERSHIP_FORM } from '../../../src/features/membershipForm';
import { prefilledValues, toUpdateAnswers } from '../../../src/features/memberUpdate/model/form';

const saved: SavedMemberData = { name: 'Ana Lima', confirmed: false };

describe('member update prefilled form', () => {
  it('fills only the name and the formatted CPF', () => {
    const values = prefilledValues('52998224725', saved);

    expect(values).toEqual({ ...EMPTY_MEMBERSHIP_FORM, name: 'Ana Lima', cpf: '529.982.247-25' });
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
