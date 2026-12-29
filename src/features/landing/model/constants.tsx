// Local
import { SitePage, sitePath } from '../../../routes/paths';
import graduation from '../../../assets/landing/graduation.jpg';
import kids from '../../../assets/landing/kids.jpg';
import smallGroup from '../../../assets/landing/small-group.jpg';
import solidarity from '../../../assets/landing/solidarity.jpg';
import { ChannelVideo } from '../../../shared/types/channelVideo';
import { IFooterColumn, IParticipation, ISeries, IStatement } from './types';

export const NAV_LINKS = [
  { to: sitePath(), label: 'Início' },
  { to: sitePath(SitePage.About), label: 'Conheça' },
  { to: sitePath(SitePage.Participate), label: 'Participe' },
  { to: sitePath(SitePage.Messages), label: 'Mensagens' },
  { to: sitePath(SitePage.Contribute), label: 'Contribua' },
];

export const HEADLINE = ['Mais que uma igreja,', 'Uma familia'];

export const SUBHEADLINE = 'Uma Igreja Bíblica, contextualizada, simples, relevante e relacional';

export const INTRO_PARAGRAPHS = [
  'Nossa Igreja está localizada no Bairro Palmeiras/BH. Foi organizada em 09 de agosto de 1980. E durante todos esses anos tem se preocupado em ser uma extensão do ministério terreno de Jesus - servindo e amando. Somos filiados a Convenção Batista Brasileira e Convenção Batista Mineira.',
  'Queremos que todos aqueles que estiverem entre nós se sintam amados e cuidados.',
  'Por isso, nosso slogan: mais que uma igreja, uma família.',
  'Na família, as pessoas se conhecem, têm nome, têm vida em comum. Assim buscamos viver.',
  'Numa família, as pessoas são diferentes, mas se relacionam e se respeitam. Na Igreja Batista Palmeiras as diferenças são vistas como algo saudável. Na família, seus integrantes possuem empatia; isto é, sentem o que o outro sente. Acreditamos que o mesmo deve ocorrer dentro da Igreja: "Alegrem-se com os que se alegram e chorem com os que choram. Tenham por todos o mesmo cuidado" (Romanos 12 - 15,16). Cremos nisso e buscamos viver isso!',
];

export const PURPOSE = ['Existimos para amar a Deus,', 'acolher as pessoas e servir à cidade.'];

export const PURPOSE_HIGHLIGHT = 'Existimos para amar a Deus, acolher as pessoas e servir À CIDADE!';

export const SERVICE_TIMES = ['Todos os domingos', 'às 19:00h'];

export const ADDRESS = ['Av. Dom João VI, 1676', 'Bairro Palmeiras', 'Belo Horizonte - MG', 'CEP 30575-460'];

export const CHURCH_EMAIL = 'contato@ibcpalmeiras.com.br';

export const PASTOR_EMAIL = 'aredes@ibcpalmeiras.com.br';

export const WELCOME = 'Você é muito bem vindo entre nós!';

export const HISTORY_PARAGRAPHS = [
  'Nossa Igreja está localizada no Bairro Palmeiras/BH. A Igreja Batista Palmeiras foi organizada em 09 de agosto de 1980. E durante todos esses anos tem se preocupado em ser uma extensão do ministério terreno de Jesus - servindo e amando. Somos filiados a Convenção Batista Brasileira e Convenção Batista Mineira.',
  'Queremos que todos aqueles que estiverem entre nós se sintam amados e cuidados. Por isso, nosso slogan: mais que uma igreja, uma família.',
  'Na família, as pessoas se conhecem, têm nome, têm vida em comum. Assim buscamos viver. Numa família, as pessoas são diferentes, mas se relacionam e se respeitam. Na Igreja Batista Palmeiras as diferenças são vistas como algo saudável. Na família, seus integrantes possuem empatia; isto é, sentem o que o outro sente. Acreditamos que o mesmo deve ocorrer dentro da Igreja: "Alegrem-se com os que se alegram e chorem com os que choram. Tenham por todos o mesmo cuidado" (Rm. 12.15,16). Cremos nisso e buscamos viver isso!',
  'Venha nos conhecer e fazer parte da nossa família.',
];

export const STATEMENTS: IStatement[] = [
  {
    title: 'Visão',
    text: 'Queremos ser uma igreja que cresce para cima, em direção a Deus, buscando viver de modo a agradar o coração do nosso supremo pastor, Jesus Cristo; uma igreja que cresce para fora, no sentido de ser relevante - espiritual e socialmente - à comunidade ao nosso redor; e uma igreja que cresce para dentro, no seu relacionamento uns com os outros, buscando, sempre, a celebração da unidade, vivendo como família de Deus.',
  },
  {
    title: 'Missão',
    text: 'A missão da Igreja Batista Palmeiras é tornar Jesus Cristo vivo e ativo em nós, de modo que o mundo experimente o amor, a graça e a misericórdia de Deus entre nós.',
  },
  { title: 'Valores', text: 'Acreditamos em uma Igreja Bíblica, contextualizada, simples, relevante e relacional.' },
];

export const PASTOR_PARAGRAPHS = [
  'é casado com Eilan Rodrigues.',
  'Bacharel em Teologia pela Faculdade Teológica Batista de São Paulo, Pós-graduado em Filosofia. Pós-graduado em Gestão de negócios e pessoas. Atuou na Juventude Batista Mineira (JUBAM) por quase dois anos. Foi pastor de adolescentes e jovens por cinco anos. É pastor na Igreja Batista Palmeiras desde dezembro de 2018.',
];

export const BANK_LINK_TEXT = 'clique aqui';

export const PARTICIPATIONS: IParticipation[] = [
  {
    title: 'Pequenos Grupos',
    anchor: 'small-groups',
    photo: smallGroup,
    photoAlt: 'Pequeno grupo reunido em uma casa',
    paragraphs: [
      'Os primeiros cristãos se reuniam predominantemente nas casas. Da mesma maneira os pequenos grupos tem ocupado um lugar central no cotidiano da Igreja Batista Palmeiras.',
      'Nossos Pgs são formados por pessoas comprometidas entre si, que vivem suas vidas juntas servindo umas as outras. A cada semana, todos membros se reúnem para aprender sobre Deus, orar, comer, rir e viver. As células são o coração da nossa igreja.',
      'Para participar de um pequeno grupo é importante que você se torne membro da nossa igreja. Caso precise de mais informações estamos à disposição.',
    ],
  },
  {
    title: 'Vida Solidária',
    anchor: 'solidary-life',
    photo: solidarity,
    photoAlt: 'Entrega de refeições do Vida Solidária',
    paragraphs: [
      'Através do Vida Solidária, você tem a oportunidade de tornar Deus vivo e ativo na vida de quem precisa.',
      'O vida é uma rede de solidariedade da Igreja Batista Palmeiras. Esse projeto se mantém por meio de voluntários, tanto para contribuição quanto execução.',
      'Participe e seja a extensão das mãos de Deus na vida de quem precisa. Não perca essa oportunidade.',
      `Caso queira se tornar um mantenedor desse projeto, você pode usar os envelopes disponíveis em nosso auditório principal, durante as celebrações, ou fazer um depósito (favor nos comunicar para que possamos identificar sua contribuição), caso precise da conta bancária, ${BANK_LINK_TEXT}.`,
      'O desejo do nosso coração é que você não fique de fora desse projeto.',
    ],
  },
  {
    title: 'Palmeiras Kids',
    anchor: 'kids',
    photo: kids,
    photoAlt: 'Programação do Palmeiras Kids',
    paragraphs: [
      'Nossa Igreja é apaixonada pelas novas gerações. Aos domingos ás 19h temos uma super programação para as crianças durante o momento da pregação da Palavra. Com voluntários apaixonadas procuramos oferecer as crianças o nosso melhor.',
    ],
  },
  {
    title: 'Oficina do Discípulo',
    anchor: 'discipleship',
    photo: graduation,
    photoAlt: 'Formatura de uma turma da Oficina do Discípulo',
    paragraphs: [
      'Nossa igreja acredita muito no discipulado. Nossa oficina do discípulo tem por objetivo oferecer aos membros capacitações nas mais diversas áreas seja de forma presencial ou online.',
      'Na foto ao lado temos a formatura de uma de nossas turmas que estudaram o livro de Gênesis.',
      'Nossa igreja oferece ainda cursos como "mulher única", "homem ao máximo" e outros.',
      'Nossa oficina é modular, ou seja, nem sempre ela acontece, fique atento quanto as datas.',
    ],
  },
];

export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/channel/UCiU7zanypE5OozFNotIxtUg';

export const YOUTUBE_WATCH_URL = 'https://www.youtube.com/watch?v=';

export const YOUTUBE_THUMBNAIL_URL = 'https://i.ytimg.com/vi/';

export const YOUTUBE_THUMBNAIL_FILE = '/hq720.jpg';

export const YOUTUBE_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=';

export const YOUTUBE_UPLOADS_ID = 'UUiU7zanypE5OozFNotIxtUg';

export const SPOTIFY_URL = 'https://open.spotify.com/show/49JaI6BMb7tu9kurpFHSbD';

export const VIDEOS: ChannelVideo[] = [
  {
    id: '89nffelgjbI',
    title: 'Para onde iremos nós? | Pr. Ozenildo Rocha -  27/12/2026',
    description:
      '🔴 Culto Ao Vivo - Igreja Batista Palmeiras - 27/12/2026 Para onde iremos nós? | Pr. Ozenildo Rocha',
    duration: '01:39:38',
  },
  {
    id: '-RJt4qGBk1M',
    title: 'Musical - O Natal não é o que você pensa  -  13/12/2026',
    description:
      '🔴 Culto Ao Vivo - Igreja Batista Palmeiras - 13/12/2026 Musical - O Natal não é o que você pensa | Pr. Ismael Arêdes',
    duration: '01:36:35',
  },
  {
    id: '4UMyDUiVh_I',
    title: 'A Última Palavra - Entre nós | Pr. Geraldo Barroso  -  29/11/2026',
    description:
      '🔴 Culto Ao Vivo - Igreja Batista Palmeiras - 29/11/2026 A Última Palavra - Entre nós | Pr. Geraldo Barroso',
    duration: '01:28:29',
  },
  {
    id: '7MPsabJ2Lwo',
    title: 'O rosto de Deus - Gênesis 33  l Pr. Geraldo Barroso  - 27/09/2026',
    description:
      '🔴 Culto Ao Vivo - Igreja Batista Palmeiras | 27/09/2026 Mensagem: O rosto de Deus - Gênesis 33',
    duration: '01:11:06',
  },
  {
    id: 'tAarCxV5xNE',
    title: 'Musical: Meu Coração Anseia pelo Natal - Aliança Vocal - 06/12/2026',
    description:
      '🔴 Culto Ao Vivo - Igreja Batista Palmeiras - 06/12/2026 Musical: Meu Coração Anseia pelo Natal',
    duration: '01:49:32',
  },
  {
    id: 'pFwzaPFh1oQ',
    title: 'O Deus que nos consola | Pr. Ismael Aredes  -  29/11/2026',
    description:
      '🔴 Culto Ao Vivo - Igreja Batista Palmeiras - 29/11/2026 O Deus que nos consola | Pr. Ismael Aredes',
    duration: '01:52:07',
  },
];

export const SERIES: ISeries[] = [
  { id: 'PLeWlfLU3n_5rvLDw3BS_gVUV6BOhIlzUH', title: 'Entre Nós · Culto da Família 2026', videos: 6 },
  { id: 'PLeWlfLU3n_5q5VE1IKYey8rFGTAouA9M5', title: 'Doze Homens Extraordinariamente Comuns', videos: 11 },
  { id: 'PLeWlfLU3n_5qqS_JN4G7VqmuXbok4pVNy', title: 'Pecados Aceitáveis', videos: 11 },
  { id: 'PLeWlfLU3n_5p0i6ADi8w2fYGRTzgd0nzr', title: 'Exposições em Filipenses', videos: 14 },
  { id: 'PLeWlfLU3n_5rKPN-bHURaBlCs21XoADhK', title: 'Exposições em Efésios', videos: 21 },
  { id: 'PLeWlfLU3n_5pdZS0uwibIywkhDX49SHh9', title: '1ª Timóteo', videos: 15 },
];

export const CONTRIBUTION_TEXT =
  'Nossa Igreja se mantém por meio de ofertas voluntárias, quem frequenta a Batista Palmeiras sabe que sempre falamos em generosidade. Nos ajude a avançar cada vez mais. Você pode contribuir financeiramente pelos dados abaixo:';

export const CNPJ = 'CNPJ: 16.886.715/0001-23';

export const BANK_HOLDER = 'Igreja Batista Central no Palmeiras';

export const BANK_LINES = [
  `${CNPJ} - PIX`,
  'Banco: ITAÚ (número 341)',
  'Agência: 3075',
  'Conta-Corrente: 01580-4',
];

export const PIX_KEY = '16886715000123';

export const CONTACT_PLACEHOLDER = 'Digite aqui o deseja nos falar...';

export const CONTACT_SUBJECT = 'Contato pelo site';

export const FOOTER_SLOGAN = 'Igreja Batista Palmeiras | Mais que uma Igreja, uma Família!';

export const REVEAL_DURATION_MS = 900;

export const REVEAL_STAGGER_MS = 120;

export const REVEAL_MAX_STEPS = 3;

export const REVEAL_OFFSET = '48px';

export const PASTOR_ANCHOR = 'pastor';

export const CONTACT_ANCHOR = 'contato';

export const FOOTER_COLUMNS: IFooterColumn[] = [
  {
    title: 'Conheça',
    links: [
      { label: 'Nossa História', to: sitePath(SitePage.About) },
      { label: 'Pastor', to: sitePath(SitePage.About, PASTOR_ANCHOR) },
      { label: 'Contribua', to: sitePath(SitePage.Contribute) },
      { label: 'Fale com a gente', to: sitePath(undefined, CONTACT_ANCHOR) },
    ],
  },
  {
    title: 'Participe',
    links: PARTICIPATIONS.map(({ title, anchor }) => ({ label: title, to: sitePath(SitePage.Participate, anchor) })),
  },
];

export const FOOTER_CHANNELS = [
  { label: 'YouTube', href: YOUTUBE_CHANNEL_URL },
  { label: 'Spotify', href: SPOTIFY_URL },
  { label: 'Playlist de mensagens', href: `${YOUTUBE_PLAYLIST_URL}${YOUTUBE_UPLOADS_ID}` },
];
