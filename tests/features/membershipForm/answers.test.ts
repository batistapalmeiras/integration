// Local
import { prefilledForm, toMembershipFormAnswers } from '../../../src/features/membershipForm/model/answers';
import { stepSchemas } from '../../../src/features/membershipForm/model/schemas';
import { MembershipInterestCheck, SavedMembershipAnswers } from '../../../src/shared/domain/publicMembership';

const PHONE = '(31) 99999-8888';

const nothingSaved: SavedMembershipAnswers = {
  email: '',
  birthDate: '',
  gender: '',
  cpf: '',
  maritalStatus: '',
  profession: '',
  zip: '',
  street: '',
  number: '',
  complement: '',
  neighborhood: '',
  city: '',
  state: '',
  entryType: '',
  baptismChurch: '',
  originChurch: '',
  previousChurch: '',
  baptismInfo: '',
  maritalStatusStory: '',
  ministryInterests: [],
  wantsSmallGroup: '',
  smallGroupId: '',
  secretSociety: '',
  membershipNote: '',
};

const check = (saved: Partial<SavedMembershipAnswers>): MembershipInterestCheck => ({
  name: 'Ana Lima',
  alreadySubmitted: false,
  lessonsAttended: 4,
  lessonsTotal: 4,
  saved: { ...nothingSaved, ...saved },
});

describe('prefilledForm', () => {
  it('fills from the integration signup answers', () => {
    const form = prefilledForm(
      PHONE,
      check({
        previousChurch: 'Igreja Batista Central',
        baptismInfo: 'Sim — Primeira Igreja Batista',
        maritalStatusStory: 'Casado(a) — Casados há 5 anos.',
      }),
    );
    expect(form).toMatchObject({
      name: 'Ana Lima',
      phone: PHONE,
      lastChurch: 'Igreja Batista Central',
      baptismChurch: 'Primeira Igreja Batista',
      maritalStatus: 'married',
      entryType: '',
      statuteAgreed: false,
    });
  });

  it('fills the profession from the member record', () => {
    expect(prefilledForm(PHONE, check({ profession: 'dentist' })).profession).toBe('dentist');
  });

  it('does not take a denial as the last church', () => {
    expect(prefilledForm(PHONE, check({ previousChurch: 'Nenhuma' })).lastChurch).toBe('');
  });

  it('suggests membership by baptism to who said they are not baptized', () => {
    expect(prefilledForm(PHONE, check({ baptismInfo: 'Não' })).entryType).toBe('baptism');
  });

  it('prefers the member record over the signup answers', () => {
    const form = prefilledForm(
      PHONE,
      check({
        maritalStatus: 'widowed',
        maritalStatusStory: 'Casado(a)',
        baptismChurch: 'Igreja Batista Bela Vista',
        baptismInfo: 'Sim — Outra igreja',
        originChurch: 'Igreja de origem',
        previousChurch: 'Igreja anterior',
        cpf: '52998224725',
        zip: '30140071',
      }),
    );
    expect(form).toMatchObject({
      maritalStatus: 'widowed',
      baptismChurch: 'Igreja Batista Bela Vista',
      lastChurch: 'Igreja de origem',
      cpf: '529.982.247-25',
      zip: '30140-071',
    });
  });

  it('reads the secret society and small group answers', () => {
    expect(prefilledForm(PHONE, check({ secretSociety: 'Não ' }))).toMatchObject({
      secretSociety: 'no',
      secretSocietyName: '',
    });
    expect(prefilledForm(PHONE, check({ secretSociety: 'Maçonaria' }))).toMatchObject({
      secretSociety: 'yes',
      secretSocietyName: 'Maçonaria',
    });
    expect(prefilledForm(PHONE, check({ smallGroupId: 'pg-1' }))).toMatchObject({
      wantsSmallGroup: 'already',
      smallGroupId: 'pg-1',
    });
  });
});

describe('toMembershipFormAnswers', () => {
  const filled = { ...prefilledForm(PHONE, check({})), entryType: 'transfer_letter' as const, baptismChurch: 'IBC' };

  it('drops what the chosen answers hide', () => {
    const answers = toMembershipFormAnswers(
      {
        ...filled,
        entryType: 'baptism',
        ministryInterests: ['Louvor'],
        wantsToServe: 'no',
        wantsSmallGroup: 'yes',
        smallGroupId: 'pg-1',
        secretSociety: 'no',
        secretSocietyName: 'Maçonaria',
      },
      '',
    );
    expect(answers).toMatchObject({
      baptismChurch: '',
      ministryInterests: [],
      smallGroupId: null,
      secretSociety: 'Não',
    });
  });

  it('sends the profession typed in the form', () => {
    expect(toMembershipFormAnswers({ ...filled, profession: 'dentist' }, '').profession).toBe('dentist');
  });

  it('keeps the details of the answers that ask for them', () => {
    const answers = toMembershipFormAnswers(
      {
        ...filled,
        wantsSmallGroup: 'already',
        smallGroupId: 'pg-1',
        secretSociety: 'yes',
        secretSocietyName: ' Maçonaria ',
      },
      'token-1',
    );
    expect(answers).toMatchObject({
      baptismChurch: 'IBC',
      smallGroupId: 'pg-1',
      secretSociety: 'Maçonaria',
      photoToken: 'token-1',
    });
  });
});

describe('contact step', () => {
  const valid = {
    phone: '(31) 99999-8888',
    email: 'ana@exemplo.com',
    zip: '30140-071',
    street: 'Rua A',
    number: '10',
    complement: '',
    neighborhood: 'Centro',
    city: 'Belo Horizonte',
    state: 'MG',
  };
  const signupContact = stepSchemas(true)[2];
  const classContact = stepSchemas(false)[2];

  it('lets only the CPF signup leave the phone empty', () => {
    expect(signupContact.safeParse({ ...valid, phone: '' }).success).toBe(true);
    expect(classContact.safeParse({ ...valid, phone: '' }).success).toBe(false);
  });

  it('wants a complete phone when one is given', () => {
    expect(signupContact.safeParse(valid).success).toBe(true);
    expect(signupContact.safeParse({ ...valid, phone: '(31) 9999' }).success).toBe(false);
  });
});
