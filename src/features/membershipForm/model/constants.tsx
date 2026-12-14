// Local
import { toOptions } from '../../../shared/domain/text';
import { EntryType, WANTS_SMALL_GROUP_LABELS } from '../../../shared/types/church';
import { buildEntryTypeOptions } from './options';
import { LastChurchPrompt, MembershipFormValues } from './types';

export const EMPTY_MEMBERSHIP_FORM: MembershipFormValues = {
  name: '',
  gender: '',
  cpf: '',
  birthDate: '',
  maritalStatus: '',
  profession: '',
  phone: '',
  email: '',
  zip: '',
  street: '',
  number: '',
  complement: '',
  neighborhood: '',
  city: '',
  state: '',
  entryType: '',
  baptismChurch: '',
  lastChurch: '',
  statuteAgreed: false,
  ministryInterests: [],
  wantsToServe: '',
  wantsSmallGroup: '',
  smallGroupId: '',
  secretSociety: '',
  secretSocietyName: '',
  membershipNote: '',
  photo: null,
};

export const WANTS_SMALL_GROUP_OPTIONS = toOptions(WANTS_SMALL_GROUP_LABELS);

export const WANTS_TO_SERVE_LABELS = {
  yes: 'Sim',
  no: 'Não posso ou não desejo servir agora',
};

export const WANTS_TO_SERVE_OPTIONS = toOptions(WANTS_TO_SERVE_LABELS);

export const ENTRY_TYPE_OPTIONS = buildEntryTypeOptions();

export const LAST_CHURCH_PROMPTS: Record<EntryType, LastChurchPrompt> = {
  baptism: {
    label: 'Qual a última igreja que você frequentou?',
    review: 'Última igreja que frequentou',
    placeholder: 'Ex.: Igreja Batista Central no Palmeiras',
    hint: 'Se a Batista Palmeiras é a primeira igreja que você frequenta, escreva o nome dela.',
  },
  transfer_letter: {
    label: 'De qual igreja você é membro hoje?',
    review: 'Igreja onde é membro',
    placeholder: 'Nome da igreja onde você é membro',
    hint: 'É dessa igreja que vamos pedir sua carta.',
  },
  acclamation: {
    label: 'De qual igreja você vem?',
    review: 'Igreja de onde vem',
    placeholder: 'Nome da igreja que você frequentava',
  },
  reconciliation: {
    label: 'De qual igreja você foi desligado(a)?',
    review: 'Igreja de onde foi desligado(a)',
    placeholder: 'Nome da igreja de onde você foi desligado(a)',
  },
};

export const SERVE_STEP_TITLE = 'Servir e comunidade';

export const STEP_TITLES = [
  'Seus dados',
  'Sua foto',
  'Contato e endereço',
  'Sua caminhada',
  'Estatuto',
  SERVE_STEP_TITLE,
];

export const SMALL_GROUP_MINISTRIES = ['Anfitrião de PG', 'Líder de PG'];

export const SMALL_GROUP_MINISTRY_OPTION = 'Pequenos Grupos – Anfitrião ou Líder';
