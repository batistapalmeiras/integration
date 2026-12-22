// Local
import { keyParser, optional } from '../lib/parse';
import { EntryType } from '../types/church';
import { CouncilDate } from './councils';
import { MemberFlag, MemberFlagMark } from './memberFlags';
import { PhotoOwner } from './memberPhotos';
import { MemberNeighborhood } from './neighborhoods';
import { toOptions } from './text';

export type MembershipStatus = 'active' | 'transferred' | 'removed' | 'deceased';

export const COUNTED_MEMBERSHIP_STATUSES: MembershipStatus[] = ['active'];

export const MEMBERSHIP_STATUS_LABELS: Record<MembershipStatus, string> = {
  active: 'Ativo',
  transferred: 'Transferido',
  removed: 'Desligado',
  deceased: 'Falecido',
};

export const MEMBERSHIP_STATUS_TONES: Record<MembershipStatus, 'success' | 'neutral'> = {
  active: 'success',
  transferred: 'neutral',
  removed: 'neutral',
  deceased: 'neutral',
};

export type Gender = 'male' | 'female';

export const GENDER_LABELS: Record<Gender, string> = {
  male: 'Masculino',
  female: 'Feminino',
};

export type MaritalStatus = 'single' | 'married' | 'widowed' | 'divorced' | 'stable_union';

export const MARITAL_STATUS_LABELS: Record<MaritalStatus, string> = {
  single: 'Solteiro(a)',
  married: 'Casado(a)',
  divorced: 'Divorciado(a)',
  widowed: 'Viúvo(a)',
  stable_union: 'União estável',
};

export const PROFESSION_LABELS = {
  butcher: 'Açougueiro(a)',
  acupuncturist: 'Acupunturista',
  administrator: 'Administrador(a)',
  lawyer: 'Advogado(a)',
  community_health_agent: 'Agente comunitário de saúde',
  travel_agent: 'Agente de viagens',
  funeral_worker: 'Agente funerário(a)',
  farmer: 'Agricultor(a)',
  agronomist: 'Agrônomo(a)',
  general_helper: 'Ajudante geral',
  warehouse_clerk: 'Almoxarife',
  automation_analyst: 'Analista de automação',
  purchasing_analyst: 'Analista de compras',
  controllership_analyst: 'Analista de controladoria',
  data_analyst: 'Analista de dados',
  marketing_analyst: 'Analista de marketing',
  quality_analyst: 'Analista de qualidade',
  hr_analyst: 'Analista de RH',
  it_analyst: 'Analista de TI',
  financial_analyst: 'Analista financeiro',
  beekeeper: 'Apicultor(a)',
  retired: 'Aposentado(a)',
  concrete_worker: 'Armador(a) / Concreteiro(a)',
  architect: 'Arquiteto(a)',
  artisan: 'Artesão(ã)',
  artist: 'Artista',
  registry_assistant: 'Assistente de cadastro',
  executive_assistant: 'Assistente executivo(a)',
  legal_assistant: 'Assistente jurídico(a)',
  social_worker: 'Assistente social',
  attendant: 'Atendente',
  actor: 'Ator / Atriz',
  auditor: 'Auditor(a)',
  auto_electrician: 'Auto elétrico(a)',
  self_employed: 'Autônomo(a)',
  administrative_assistant: 'Auxiliar administrativo(a)',
  accounting_assistant: 'Auxiliar contábil',
  school_assistant: 'Auxiliar de classe / Monitor(a)',
  cook_assistant: 'Auxiliar de cozinha',
  payroll_assistant: 'Auxiliar de departamento pessoal',
  nursing_assistant: 'Auxiliar de enfermagem',
  office_assistant: 'Auxiliar de escritório',
  laundry_worker: 'Auxiliar de lavanderia',
  cleaner: 'Auxiliar de limpeza / Diarista',
  logistics_assistant: 'Auxiliar de logística',
  mechanic_assistant: 'Auxiliar de mecânico',
  production_assistant: 'Auxiliar de produção',
  dental_assistant: 'Auxiliar de saúde bucal',
  tiler: 'Azulejista / Ladrilheiro(a)',
  babysitter: 'Babá',
  pharmacy_assistant: 'Balconista de farmácia',
  bank_clerk: 'Bancário(a)',
  barber: 'Barbeiro(a)',
  bartender: 'Bartender / Barman',
  biologist: 'Biólogo(a)',
  biomedical_professional: 'Biomédico(a)',
  firefighter: 'Bombeiro(a)',
  hairdresser: 'Cabeleireiro(a)',
  cashier: 'Caixa',
  truck_driver: 'Caminhoneiro(a)',
  singer: 'Cantor(a)',
  carpenter: 'Carpinteiro(a) / Marceneiro(a)',
  mail_carrier: 'Carteiro(a)',
  recycler: 'Catador(a) / Reciclador(a)',
  ceramist: 'Ceramista',
  locksmith: 'Chaveiro(a)',
  camera_operator: 'Cinegrafista',
  surgeon: 'Cirurgião(ã)',
  coach: 'Coach / Mentor(a)',
  bus_fare_collector: 'Cobrador(a)',
  store_owner: 'Comerciante / Lojista',
  confectioner: 'Confeiteiro(a)',
  consultant: 'Consultor(a)',
  accountant: 'Contador(a)',
  real_estate_agent: 'Corretor(a) de imóveis',
  insurance_broker: 'Corretor(a) de seguros',
  seamstress: 'Costureiro(a)',
  chef: 'Cozinheiro(a) / Chef',
  caregiver: 'Cuidador(a)',
  dancer: 'Dançarino(a) / Bailarino(a)',
  exterminator: 'Dedetizador(a)',
  police_chief: 'Delegado(a)',
  dentist: 'Dentista',
  unemployed: 'Desempregado(a)',
  software_developer: 'Desenvolvedor(a) de software',
  designer: 'Designer',
  interior_designer: 'Designer de interiores',
  ux_designer: 'Designer de UX/UI',
  graphic_designer: 'Designer gráfico(a)',
  dispatcher: 'Despachante',
  data_entry_clerk: 'Digitador(a)',
  disc_jockey: 'DJ',
  homemaker: 'Do lar',
  economist: 'Economista',
  editor: 'Editor(a)',
  video_editor: 'Editor(a) de vídeo',
  electrician: 'Eletricista',
  packer: 'Embalador(a)',
  entrepreneur: 'Empreendedor(a)',
  domestic_worker: 'Empregado(a) doméstico(a)',
  businessperson: 'Empresário(a)',
  plumber: 'Encanador(a)',
  nurse: 'Enfermeiro(a)',
  engineer: 'Engenheiro(a)',
  environmental_engineer: 'Engenheiro(a) ambiental',
  civil_engineer: 'Engenheiro(a) civil',
  industrial_engineer: 'Engenheiro(a) de produção',
  electrical_engineer: 'Engenheiro(a) elétrico(a)',
  mechanical_engineer: 'Engenheiro(a) mecânico(a)',
  courier: 'Entregador(a) / Motoboy',
  writer: 'Escritor(a)',
  statistician: 'Estatístico(a)',
  esthetician: 'Esteticista',
  fashion_designer: 'Estilista',
  stockist: 'Estoquista',
  student: 'Estudante',
  pharmacist: 'Farmacêutico(a)',
  physiotherapist: 'Fisioterapeuta',
  florist: 'Florista',
  speech_therapist: 'Fonoaudiólogo(a)',
  photographer: 'Fotógrafo(a)',
  fuel_attendant: 'Frentista',
  auto_body_repairer: 'Funileiro(a)',
  waiter: 'Garçom / Garçonete',
  sanitation_worker: 'Gari / Agente de limpeza urbana',
  geologist: 'Geólogo(a)',
  manager: 'Gerente',
  project_manager: 'Gerente de projetos',
  sales_manager: 'Gerente de vendas',
  graphic_worker: 'Gráfico(a)',
  municipal_guard: 'Guarda municipal',
  tour_guide: 'Guia de turismo',
  inspector: 'Inspetor(a)',
  gardener: 'Jardineiro(a)',
  jeweler: 'Joalheiro(a)',
  journalist: 'Jornalista',
  judge: 'Juiz(a)',
  car_washer: 'Lavador(a) de carros',
  manicurist: 'Manicure',
  makeup_artist: 'Maquiador(a)',
  massage_therapist: 'Massoterapeuta',
  mechanic: 'Mecânico(a)',
  physician: 'Médico(a)',
  construction_foreman: 'Mestre de obras',
  military: 'Militar',
  missionary: 'Missionário(a)',
  driver: 'Motorista',
  app_driver: 'Motorista de aplicativo',
  delivery_driver: 'Motorista de entregas',
  bus_driver: 'Motorista de ônibus',
  musician: 'Músico(a)',
  nutritionist: 'Nutricionista',
  forklift_operator: 'Operador(a) de empilhadeira',
  crane_operator: 'Operador(a) de guindaste',
  machine_operator: 'Operador(a) de máquinas',
  telemarketing_operator: 'Operador(a) de telemarketing',
  factory_worker: 'Operário(a) de fábrica',
  optician: 'Óptico(a)',
  event_organizer: 'Organizador(a) de eventos',
  orthodontist: 'Ortodontista',
  baker: 'Padeiro(a)',
  pastor: 'Pastor(a)',
  cattle_rancher: 'Pecuarista',
  pedagogue: 'Pedagogo(a)',
  pediatrician: 'Pediatra',
  bricklayer: 'Pedreiro(a)',
  personal_trainer: 'Personal trainer',
  fisherman: 'Pescador(a)',
  pilot: 'Piloto',
  painter: 'Pintor(a)',
  pizza_maker: 'Pizzaiolo(a)',
  police_officer: 'Policial',
  doorman: 'Porteiro(a)',
  content_creator: 'Produtor(a) de conteúdo',
  teacher: 'Professor(a)',
  physical_educator: 'Professor(a) de educação física',
  tutor: 'Professor(a) particular',
  university_professor: 'Professor(a) universitário(a)',
  programmer: 'Programador(a)',
  drafter: 'Projetista',
  prosthetist: 'Protético(a)',
  psychologist: 'Psicólogo(a)',
  psychiatrist: 'Psiquiatra',
  publicist: 'Publicitário(a)',
  chemist: 'Químico(a)',
  receptionist: 'Recepcionista',
  copywriter: 'Redator(a)',
  commercial_representative: 'Representante comercial',
  proofreader: 'Revisor(a)',
  lifeguard: 'Salva-vidas',
  shoemaker: 'Sapateiro(a)',
  secretary: 'Secretário(a)',
  metalworker: 'Serralheiro(a)',
  civil_servant: 'Servidor(a) público(a)',
  social_media_manager: 'Social media',
  welder: 'Soldador(a)',
  supervisor: 'Supervisor(a)',
  production_supervisor: 'Supervisor(a) de produção',
  sales_supervisor: 'Supervisor(a) de vendas',
  notary: 'Tabelião(ã) / Cartorário(a)',
  upholsterer: 'Tapeceiro(a) / Estofador(a)',
  tattoo_artist: 'Tatuador(a)',
  taxi_driver: 'Taxista',
  technician: 'Técnico(a)',
  air_conditioning_technician: 'Técnico(a) de ar-condicionado',
  elevator_technician: 'Técnico(a) de elevadores',
  nursing_technician: 'Técnico(a) de enfermagem',
  computer_technician: 'Técnico(a) de informática',
  laboratory_technician: 'Técnico(a) de laboratório',
  maintenance_technician: 'Técnico(a) de manutenção',
  refrigeration_technician: 'Técnico(a) de refrigeração',
  occupational_safety_technician: 'Técnico(a) de segurança do trabalho',
  alarm_technician: 'Técnico(a) de segurança eletrônica',
  sound_technician: 'Técnico(a) de som',
  telecom_technician: 'Técnico(a) de telecomunicações',
  electronics_technician: 'Técnico(a) em eletrônica',
  radiology_technician: 'Técnico(a) em radiologia',
  roofer: 'Telhadista',
  occupational_therapist: 'Terapeuta ocupacional',
  surveyor: 'Topógrafo(a)',
  mining_worker: 'Trabalhador(a) de mineração',
  rural_worker: 'Trabalhador(a) rural',
  translator: 'Tradutor(a) / Intérprete',
  salesperson: 'Vendedor(a)',
  street_vendor: 'Vendedor(a) ambulante',
  veterinarian: 'Veterinário(a)',
  glazier: 'Vidraceiro(a)',
  security_guard: 'Vigilante / Segurança',
  other: 'Outra',
} as const;

export type Profession = keyof typeof PROFESSION_LABELS;

export const PROFESSIONS = Object.keys(PROFESSION_LABELS);

const isProfession = (value: string): value is Profession =>
  Object.prototype.hasOwnProperty.call(PROFESSION_LABELS, value);

export function toProfession(value: string): Profession | '' {
  return isProfession(value) ? value : '';
}

export const GENDER_OPTIONS = toOptions(GENDER_LABELS);

export const MARITAL_STATUS_OPTIONS = toOptions(MARITAL_STATUS_LABELS);

export const PROFESSION_OPTIONS = toOptions(PROFESSION_LABELS);

export interface MemberRecord {
  name: string;
  phone: string;
  email: string;
  membershipStatus: MembershipStatus;
  birthDate: string;
  gender: Gender | '';
  maritalStatus: MaritalStatus | '';
  profession: Profession | '';
  addressZip: string;
  addressStreet: string;
  addressNumber: string;
  addressComplement: string;
  addressNeighborhood: string;
  addressCity: string;
  addressState: string;
  addressReference: string;
  cpf: string;
  baptismChurch: string;
  entryType: EntryType | '';
  originChurch: string;
  councilId: string;
}

export type MemberProfile = Pick<
  MemberRecord,
  | 'gender'
  | 'maritalStatus'
  | 'profession'
  | 'addressZip'
  | 'addressStreet'
  | 'addressNumber'
  | 'addressComplement'
  | 'addressNeighborhood'
  | 'addressCity'
  | 'addressState'
  | 'addressReference'
  | 'cpf'
  | 'baptismChurch'
>;

export const toMembershipStatus = keyParser(MEMBERSHIP_STATUS_LABELS, 'Situação do membro');

export const toGender = optional(keyParser(GENDER_LABELS, 'Sexo'));

export const genderOrNull = (value: string | null): Gender | null =>
  value === 'male' || value === 'female' ? value : null;

export const toMaritalStatus = optional(keyParser(MARITAL_STATUS_LABELS, 'Estado civil'));

export const canLeavePhoneEmpty = (origin: string | undefined) => origin === 'membership_signup';

export const ADDRESS_KEYS = [
  'addressZip',
  'addressStreet',
  'addressNumber',
  'addressComplement',
  'addressNeighborhood',
  'addressCity',
  'addressState',
  'addressReference',
] as const satisfies readonly (keyof MemberProfile)[];

export type MemberAddress = Pick<MemberRecord, (typeof ADDRESS_KEYS)[number]>;

interface MemberRecordInfo {
  createdAt: string;
  origin: string;
  visitedOn: string | null;
  membershipInterestSentAt: string | null;
  communityJoins: CommunityJoin[];
  council: CouncilDate | null;
  photo: PhotoOwner | null;
}

interface CommunityJoin {
  kind: 'small_group' | 'ministry';
  name: string;
  joinedAt: string;
}

interface MemberCommunity {
  smallGroupIds: string[];
  smallGroupNames: string[];
  ministryIds: string[];
  ministryNames: string[];
  leaderOfSmallGroupIds: string[];
  hostOfSmallGroupIds: string[];
  leaderOfMinistryIds: string[];
}

export interface MemberPage {
  record: MemberRecord;
  info: MemberRecordInfo;
  community: MemberCommunity;
  flags: MemberFlagMark[];
}

export interface MemberRow {
  id: string;
  name: string;
  phone: string | null;
  entry_type: EntryType | null;
  membership_status: MembershipStatus;
  photo: PhotoOwner | null;
  flags: MemberFlag[];
  birthDate: string | null;
  gender: Gender | null;
  maritalStatus: MaritalStatus | null;
  inSmallGroup: boolean;
  inMinistry: boolean;
  profession: string | null;
  neighborhood: MemberNeighborhood | null;
}
