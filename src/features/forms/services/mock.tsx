// Libs
import { formatCPF } from 'bp-kit';
// Local
import { AnswerValue, FormDefinition, FormPerson, FormResponse, FormType, ResponseStatus } from '../model/types';

export const MOCK_TYPES: FormType[] = [
  {
    id: 'type-baptism',
    name: 'Batismo',
    title: 'Batismo',
    description: 'Venha celebrar conosco o batismo de novos irmãos. Confirme sua presença e, se quiser, avise o que pode levar para o lanche.',
    withSpots: false,
    withOfferings: false,
    offerings: [],
    priceMode: 'none',
    allowPartner: true,
    fields: [
      {
        id: 'tpl-bring',
        type: 'multiChoice',
        label: 'O que você pode levar?',
        required: false,
        options: ['Bolo', 'Salgados', 'Refrigerante', 'Frutas', 'Nada desta vez'],
      },
    ],
  },
  {
    id: 'type-party',
    name: 'Confraternização',
    title: 'Confraternização',
    description: 'Um tempo para estarmos juntos, conversar e celebrar como família. Confirme sua presença.',
    withSpots: false,
    withOfferings: false,
    offerings: [],
    priceMode: 'none',
    allowPartner: true,
    fields: [],
  },
  {
    id: 'type-shirt',
    name: 'Camisa de Voluntários',
    title: 'Camisa de Voluntários',
    description: 'Faça o pedido da sua camisa de voluntário. Cada pessoa preenche o seu próprio pedido, com tamanho e modelo.',
    withSpots: false,
    withOfferings: false,
    offerings: [],
    priceMode: 'required',
    allowPartner: false,
    fields: [
      { id: 'tpl-size', type: 'select', label: 'Tamanho', required: true, options: ['P', 'M', 'G', 'GG', 'GGG'] },
      { id: 'tpl-model', type: 'singleChoice', label: 'Modelo', required: true, options: ['Masculino', 'Feminino'] },
      { id: 'tpl-quantity', type: 'number', label: 'Quantidade', required: true, options: [] },
    ],
  },
  {
    id: 'type-course',
    name: 'Curso',
    title: 'Curso',
    description: 'Escolha os cursos que você quer fazer. As vagas são limitadas; se um curso encher, você entra na lista de espera dele.',
    withSpots: false,
    withOfferings: true,
    offerings: [
      { id: 'cat-couples', name: 'Curso para casais', price: 120, spots: 10, enabled: true },
      { id: 'cat-finance', name: 'Finanças no lar', price: 60, spots: 20, enabled: true },
      { id: 'cat-dating', name: 'Namoro com propósito', price: 90, spots: 15, enabled: true },
      { id: 'cat-discipleship', name: 'Discipulado', price: 40, spots: 30, enabled: true },
      { id: 'cat-parenting', name: 'Pais e filhos', price: 70, spots: 12, enabled: true },
    ],
    priceMode: 'none',
    allowPartner: true,
    fields: [],
  },
];

export const MOCK_FORMS: FormDefinition[] = [
  {
    id: 'form-baptism',
    slug: 'batismo-28-11',
    typeId: 'type-baptism',
    title: 'Batismo de 28/11',
    description: 'Confirme sua presença no batismo e nos diga o que pode levar para o café depois da celebração.',
    startDate: '2026-11-20',
    endDate: '2026-11-27',
    allowPartner: true,
    spots: null,
    price: null,
    offerings: [],
    fields: [
      {
        id: 'bring',
        type: 'multiChoice',
        label: 'O que você pode levar?',
        required: false,
        options: ['Bolo', 'Salgados', 'Refrigerante', 'Frutas', 'Nada desta vez'],
      },
      { id: 'notes', type: 'textarea', label: 'Alguma observação?', required: false, options: [] },
    ],
  },
  {
    id: 'form-couples',
    slug: 'curso-para-casais',
    typeId: 'type-course',
    title: 'Cursos para casais e noivos',
    description: 'Escolha os cursos em que quer se inscrever. Cada um tem o seu valor e as suas vagas.',
    startDate: '2026-11-10',
    endDate: '2026-12-05',
    allowPartner: true,
    spots: null,
    price: null,
    offerings: [
      { id: 'off-couples', name: 'Curso para casais', price: 120, spots: 10, enabled: true },
      { id: 'off-finance', name: 'Finanças no lar', price: 60, spots: 20, enabled: true },
      { id: 'off-dating', name: 'Namoro com propósito', price: 90, spots: 15, enabled: true },
    ],
    fields: [
      {
        id: 'status',
        type: 'singleChoice',
        label: 'Situação do casal',
        required: true,
        options: ['Casados', 'Noivos', 'Namorando'],
      },
      {
        id: 'source',
        type: 'select',
        label: 'Como conheceu o curso?',
        required: false,
        options: ['Culto', 'Grupo de transmissão', 'Indicação de amigos', 'Outro'],
      },
      { id: 'restriction', type: 'textarea', label: 'Alguma restrição ou necessidade?', required: false, options: [] },
    ],
  },
  {
    id: 'form-shirts',
    slug: 'camisas-2026',
    typeId: 'type-shirt',
    title: 'Camisas da igreja 2026',
    description: 'Pedido individual de camisa. Cada pessoa preenche o seu.',
    startDate: '2026-11-15',
    endDate: '2026-12-15',
    allowPartner: false,
    spots: null,
    price: null,
    offerings: [],
    fields: [
      { id: 'size', type: 'select', label: 'Tamanho', required: true, options: ['P', 'M', 'G', 'GG', 'GGG'] },
      { id: 'model', type: 'singleChoice', label: 'Modelo', required: true, options: ['Masculino', 'Feminino'] },
      { id: 'quantity', type: 'number', label: 'Quantidade', required: true, options: [] },
    ],
  },
  {
    id: 'form-cantata',
    slug: 'cantata-de-natal-2025',
    typeId: 'type-party',
    title: 'Cantata de Natal 2025',
    description: 'Confirmação de presença na cantata.',
    startDate: '2025-11-20',
    endDate: '2025-12-15',
    allowPartner: true,
    spots: null,
    price: null,
    offerings: [],
    fields: [],
  },
];

export const MOCK_PEOPLE: FormPerson[] = [
  { name: 'Maria Helena Souza', phone: '(11) 98888-1001', cpf: '111.444.777-35', email: 'maria@example.com', spouseName: 'Carlos Souza' },
  { name: 'João Pedro Lima', phone: '(11) 97777-2002', cpf: '529.982.247-25', email: '', spouseName: 'Juliana Lima' },
  { name: 'Ana Beatriz Costa', phone: '(11) 96666-3003', cpf: '390.533.447-05', email: 'ana@example.com', spouseName: null },
];

interface Row {
  name: string;
  phone: string;
  member: boolean;
  partner: string | null;
  answers: Record<string, AnswerValue>;
  day: string;
  status?: ResponseStatus;
  offering?: string;
}

function buildResponses(formId: string, base: number, rows: Row[]): FormResponse[] {
  return rows.map((row, index) => ({
    id: `${formId}-${index + 1}`,
    formId,
    person: {
      name: row.name,
      phone: row.phone,
      cpf: formatCPF(String(base + index * 7919)),
      email: '',
      spouseName: null,
    },
    isMember: row.member,
    partnerName: row.partner,
    offeringId: row.offering ?? null,
    answers: row.answers,
    status: row.status ?? 'confirmed',
    submittedAt: `${row.day}:00-03:00`,
  }));
}

const BAPTISM_ROWS: Row[] = [
  { name: 'Carla Mendes', phone: '(11) 95555-0101', member: true, partner: 'Roberto Mendes', answers: { bring: ['Bolo'] }, day: '2026-11-21T09:12' },
  { name: 'Fernando Alves', phone: '(11) 95555-0102', member: true, partner: null, answers: { bring: ['Salgados', 'Refrigerante'] }, day: '2026-11-21T11:40' },
  { name: 'Luciana Prado', phone: '(11) 95555-0103', member: true, partner: 'Marcos Prado', answers: { bring: ['Frutas'], notes: 'Vamos chegar um pouco mais cedo.' }, day: '2026-11-22T08:05' },
  { name: 'Tia Rosa Ferreira', phone: '(11) 95555-0104', member: false, partner: null, answers: { bring: ['Bolo'] }, day: '2026-11-22T19:30' },
  { name: 'Paulo Henrique Dias', phone: '(11) 95555-0105', member: true, partner: 'Juliana Dias', answers: { bring: ['Nada desta vez'] }, day: '2026-11-23T07:50' },
  { name: 'Débora Nogueira', phone: '(11) 95555-0106', member: true, partner: null, answers: {}, day: '2026-11-23T12:15' },
  { name: 'Sr. Antônio Barros', phone: '(11) 95555-0107', member: false, partner: 'Sra. Lúcia Barros', answers: { bring: ['Refrigerante'] }, day: '2026-11-24T10:00' },
  { name: 'Rafael Teixeira', phone: '(11) 95555-0108', member: true, partner: null, answers: { bring: ['Salgados'] }, day: '2026-11-24T21:22' },
];

const COUPLES_ROWS: Row[] = [
  { name: 'Camila Rocha', phone: '(11) 94444-0201', member: true, partner: 'Diego Rocha', answers: { status: 'Casados', source: 'Culto' }, day: '2026-11-11T09:00', offering: 'off-couples' },
  { name: 'Bruno Martins', phone: '(11) 94444-0202', member: true, partner: 'Patrícia Martins', answers: { status: 'Casados', source: 'Grupo de transmissão' }, day: '2026-11-11T14:30', offering: 'off-couples' },
  { name: 'Letícia Gomes', phone: '(11) 94444-0203', member: true, partner: 'Thiago Gomes', answers: { status: 'Noivos', source: 'Indicação de amigos' }, day: '2026-11-12T08:20', offering: 'off-couples' },
  { name: 'Vanessa Ribeiro', phone: '(11) 94444-0204', member: false, partner: 'Eduardo Ribeiro', answers: { status: 'Casados', source: 'Indicação de amigos', restriction: 'Precisamos de um horário após as 19h.' }, day: '2026-11-13T18:45', offering: 'off-couples' },
  { name: 'Gabriel Santana', phone: '(11) 94444-0205', member: true, partner: null, answers: { status: 'Namorando', source: 'Culto' }, day: '2026-11-14T10:10', offering: 'off-couples' },
  { name: 'Renata Faria', phone: '(11) 94444-0206', member: true, partner: null, answers: { status: 'Casados', source: 'Outro' }, day: '2026-11-15T16:05', offering: 'off-couples' },
  { name: 'Marcelo Duarte', phone: '(11) 94444-0207', member: true, partner: 'Sabrina Duarte', answers: { status: 'Casados', source: 'Culto' }, day: '2026-11-18T09:35', status: 'waitlist', offering: 'off-couples' },
  { name: 'Isabela Cardoso', phone: '(11) 94444-0208', member: false, partner: null, answers: { status: 'Noivos', source: 'Grupo de transmissão' }, day: '2026-11-20T20:00', status: 'waitlist', offering: 'off-couples' },
  { name: 'Camila Rocha', phone: '(11) 94444-0201', member: true, partner: 'Diego Rocha', answers: { status: 'Casados', source: 'Culto' }, day: '2026-11-12T10:00', offering: 'off-finance' },
  { name: 'Gabriel Santana', phone: '(11) 94444-0205', member: true, partner: null, answers: { status: 'Namorando', source: 'Culto' }, day: '2026-11-14T10:12', offering: 'off-finance' },
  { name: 'Renata Faria', phone: '(11) 94444-0206', member: true, partner: null, answers: { status: 'Casados', source: 'Outro' }, day: '2026-11-15T16:07', offering: 'off-dating' },
];

const SHIRT_ROWS: Row[] = [
  { name: 'Carla Mendes', phone: '(11) 95555-0101', member: true, partner: null, answers: { size: 'M', model: 'Feminino', quantity: '2' }, day: '2026-11-16T09:00' },
  { name: 'Roberto Mendes', phone: '(11) 95555-0111', member: true, partner: null, answers: { size: 'GG', model: 'Masculino', quantity: '1' }, day: '2026-11-16T09:04' },
  { name: 'Fernando Alves', phone: '(11) 95555-0102', member: true, partner: null, answers: { size: 'G', model: 'Masculino', quantity: '1' }, day: '2026-11-17T13:20' },
  { name: 'Luciana Prado', phone: '(11) 95555-0103', member: true, partner: null, answers: { size: 'P', model: 'Feminino', quantity: '1' }, day: '2026-11-18T08:45' },
  { name: 'Paulo Henrique Dias', phone: '(11) 95555-0105', member: true, partner: null, answers: { size: 'G', model: 'Masculino', quantity: '3' }, day: '2026-11-19T19:10' },
  { name: 'Débora Nogueira', phone: '(11) 95555-0106', member: true, partner: null, answers: { size: 'M', model: 'Feminino', quantity: '1' }, day: '2026-11-20T11:30' },
];

const CANTATA_ROWS: Row[] = [
  { name: 'Carla Mendes', phone: '(11) 95555-0101', member: true, partner: 'Roberto Mendes', answers: {}, day: '2025-11-25T10:00' },
  { name: 'Fernando Alves', phone: '(11) 95555-0102', member: true, partner: null, answers: {}, day: '2025-11-26T15:00' },
];

export const MOCK_RESPONSES: FormResponse[] = [
  ...buildResponses('form-baptism', 10000000000, BAPTISM_ROWS),
  ...buildResponses('form-couples', 20000000000, COUPLES_ROWS),
  ...buildResponses('form-shirts', 30000000000, SHIRT_ROWS),
  ...buildResponses('form-cantata', 40000000000, CANTATA_ROWS),
];
