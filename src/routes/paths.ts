export enum AppRoute {
  Login = '/entrar',
  ForgotPassword = '/entrar/recuperar',
  ResetPassword = '/entrar/nova-senha',
  Dashboard = '/painel',
  Visitors = '/visitantes',
  ArchivedVisitors = '/visitantes/arquivado',
  Coffee = '/cafe-de-boas-vindas',
  CoffeeHistory = '/cafe-de-boas-vindas/historico',
  Classes = '/turmas',
  ClassesHistory = '/turmas/historico',
  Volunteers = '/controle-de-acesso',
  Reports = '/relatorios',
  Profile = '/perfil',
  ChangePassword = '/perfil/senha',
  ProfileView = '/perfil/visao',
  IntegrationSignup = '/integracao/inscricao',
  MakeupAttendance = '/turmas/reposicao',
  MembershipInterest = '/integracao/ficha-de-interesse',
  MembershipSignup = '/cadastro-do-conselho',
  Members = '/membros',
  Birthdays = '/membros/aniversariantes',
  NeighborhoodMap = '/bairros',
  Consolidation = '/consolidacao',
  ConsolidationHistory = '/consolidacao/historico',
  Membership = '/conselho',
  CouncilsHistory = '/conselho/historico',
  Ministries = '/comunidade/ministerios',
  SmallGroups = '/pequenos-grupos',
  Forms = '/formularios',
  NewForm = '/formularios/novo',
  FormTypes = '/formularios/tipos',
  NewFormType = '/formularios/tipos/novo',
  PublicForm = '/formulario',
  Site = '/site',
}

export enum SitePage {
  About = 'conheca',
  Participate = 'participe',
  Messages = 'mensagens',
  Contribute = 'contribua',
}

export const profilePath = (profileId: string) => `${AppRoute.Profile}/${profileId}`;

const sectionPath = (base: string, section?: string) => (section ? `${base}/${section}` : base);

export const profileAccessPath = (profileId: string) => sectionPath(profilePath(profileId), 'acesso');

export const memberPath = (personId: string, section?: string) => sectionPath(`${AppRoute.Members}/${personId}`, section);

export const sitePath = (page?: SitePage, anchor?: string) =>
  `${sectionPath(AppRoute.Site, page)}${anchor ? `#${anchor}` : ''}`;

export const confirmMemberPath = (personId: string) => `${AppRoute.Membership}/${personId}/confirmar`;

export const formPath = (slug: string, section?: string) => sectionPath(`${AppRoute.Forms}/${slug}`, section);

export const formTypePath = (typeId: string) => `${AppRoute.FormTypes}/${typeId}`;

export const publicFormPath = (slug: string) => `${AppRoute.PublicForm}/${slug}`;

export const coffeeRosterPath = (eventId: string) => `${AppRoute.CoffeeHistory}/${eventId}`;

export const cohortRosterPath = (cohortId: string) => `${AppRoute.ClassesHistory}/${cohortId}`;


export const councilPath = (councilId: string) => `${AppRoute.CouncilsHistory}/${councilId}`;

const ENTITY_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isEntityId = (segment: string | undefined) => !!segment && ENTITY_ID.test(segment);
