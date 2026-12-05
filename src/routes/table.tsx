// React
import { ReactNode } from 'react';
import { matchRoutes, Navigate } from 'react-router-dom';
// Libs
import { ChangePasswordPage } from 'bp-kit';
// Local
import {
  INTEGRATION_TEAM_ROLES,
  LEADERSHIP_ROLES,
  STAFF_ROLES,
  SystemModule,
  TEACHING_ROLES,
  UserRole,
} from '../types/enums';
import { OwnProfileRedirect } from '../pages/Profile/OwnProfileRedirect';
import { ProfileShell } from '../pages/Profile/components/ProfileShell';
import { LogoutSection } from '../pages/Profile/components/LogoutSection';
import { LEGACY_CLASSES_PATH, LegacyClassesRedirect } from './LegacyClassesRedirect';
import {
  BirthdaysPage,
  ClassesPage,
  CoffeeHistoryPage,
  CoffeePage,
  CoffeeRosterPage,
  CohortRosterPage,
  CohortsListPage,
  CouncilRosterPage,
  CouncilsPage,
  CommunityGroupDetailPage,
  ConsolidationHistoryPage,
  ConsolidationPage,
  DashboardPage,
  FormPublicPage,
  FormsRoutes,
  IntegrationSignupPage,
  MakeupAttendancePage,
  MemberProfilePage,
  NeighborhoodMapPage,
  ConfirmMemberPage,
  MembersPage,
  MembershipInterestPage,
  MembershipSignupPage,
  MembershipPage,
  MinistriesPage,
  ProfilePage,
  ReportsPage,
  SmallGroupsPage,
  VisitorDetailPage,
  VisitorInfoPage,
  ArchivedVisitorsPage,
  VisitorsPage,
  ViewRolePage,
  VolunteersPage,
} from './pages';
import { AppRoute, isEntityId } from './paths';

export interface RouteTarget {
  element: ReactNode;
  roles?: UserRole[];
  standalone?: boolean;
  backShell?: boolean | ((pathname: string) => boolean);
  wide?: boolean;
}

export interface RouteDefinition extends RouteTarget {
  path: string;
  list?: RouteTarget;
  module?: SystemModule;
}

const GENERAL_ADMIN = [UserRole.GeneralAdmin];

const VISITORS_LIST: RouteTarget = { element: <VisitorsPage />, roles: INTEGRATION_TEAM_ROLES };
const CHURCH = SystemModule.Church;

const FORMS_TAB_PATHS: string[] = [AppRoute.Forms, AppRoute.FormTypes];
const isFormsDetail = (pathname: string) => !FORMS_TAB_PATHS.includes(pathname.replace(/\/$/, ''));

const MEMBERS_LIST: RouteTarget = { element: <MembersPage />, roles: GENERAL_ADMIN };

export const PUBLIC_ROUTES: RouteDefinition[] = [
  { path: AppRoute.IntegrationSignup, element: <IntegrationSignupPage /> },
  { path: AppRoute.MakeupAttendance, element: <MakeupAttendancePage /> },
  { path: `${AppRoute.MakeupAttendance}/:token`, element: <Navigate to={AppRoute.MakeupAttendance} replace /> },
  { path: `${LEGACY_CLASSES_PATH}/*`, element: <LegacyClassesRedirect /> },
  { path: AppRoute.MembershipInterest, element: <MembershipInterestPage /> },
  { path: AppRoute.MembershipSignup, element: <MembershipSignupPage /> },
  { path: `${AppRoute.PublicForm}/:slug`, element: <FormPublicPage /> },
];

export const PRIVATE_ROUTES: RouteDefinition[] = [
  { path: AppRoute.Dashboard, element: <DashboardPage /> },
  { path: AppRoute.Profile, module: CHURCH, standalone: true, element: <OwnProfileRedirect /> },
  { path: `${AppRoute.Profile}/:id`, module: CHURCH, standalone: true, element: <ProfilePage /> },
  { path: `${AppRoute.Profile}/:id/:section`, module: CHURCH, standalone: true, element: <ProfilePage /> },
  {
    path: AppRoute.ChangePassword,
    module: CHURCH,
    standalone: true,
    element: (
      <ProfileShell>
        <ChangePasswordPage back={false} />
        <LogoutSection />
      </ProfileShell>
    ),
  },
  {
    path: AppRoute.ProfileView,
    module: CHURCH,
    standalone: true,
    element: (
      <ProfileShell>
        <ViewRolePage />
      </ProfileShell>
    ),
  },

  { path: `${AppRoute.Visitors}/*`, ...VISITORS_LIST },
  {
    path: AppRoute.ArchivedVisitors,
    element: <ArchivedVisitorsPage />,
    roles: INTEGRATION_TEAM_ROLES,
    backShell: true,
  },
  {
    path: `${AppRoute.Visitors}/:id`,
    element: <VisitorDetailPage />,
    roles: STAFF_ROLES,
    list: VISITORS_LIST,
    backShell: true,
  },
  { path: `${AppRoute.Visitors}/:id/detalhes`, element: <VisitorInfoPage />, roles: STAFF_ROLES, backShell: true },
  { path: `${AppRoute.Coffee}/*`, element: <CoffeePage />, roles: INTEGRATION_TEAM_ROLES },
  { path: AppRoute.CoffeeHistory, element: <CoffeeHistoryPage />, roles: INTEGRATION_TEAM_ROLES, backShell: true },
  {
    path: `${AppRoute.CoffeeHistory}/:id`,
    element: <CoffeeRosterPage />,
    roles: INTEGRATION_TEAM_ROLES,
    backShell: true,
  },
  { path: AppRoute.Classes, element: <ClassesPage />, roles: TEACHING_ROLES },
  { path: AppRoute.ClassesHistory, element: <CohortsListPage />, roles: LEADERSHIP_ROLES, backShell: true },
  { path: `${AppRoute.ClassesHistory}/:id`, element: <CohortRosterPage />, roles: LEADERSHIP_ROLES, backShell: true },
  { path: AppRoute.Membership, element: <MembershipPage />, roles: LEADERSHIP_ROLES },
  {
    path: `${AppRoute.Membership}/:id/confirmar`,
    element: <ConfirmMemberPage />,
    roles: GENERAL_ADMIN,
    backShell: true,
  },

  { path: `${AppRoute.Members}/*`, module: CHURCH, ...MEMBERS_LIST },
  { path: AppRoute.Birthdays, module: CHURCH, element: <BirthdaysPage />, roles: GENERAL_ADMIN },
  {
    path: AppRoute.NeighborhoodMap,
    module: CHURCH,
    element: <NeighborhoodMapPage />,
    roles: GENERAL_ADMIN,
    backShell: true,
    wide: true,
  },
  { path: AppRoute.Consolidation, module: CHURCH, element: <ConsolidationPage />, roles: GENERAL_ADMIN },
  {
    path: AppRoute.ConsolidationHistory,
    module: CHURCH,
    element: <ConsolidationHistoryPage />,
    roles: GENERAL_ADMIN,
    backShell: true,
  },
  {
    path: `${AppRoute.Members}/:id`,
    module: CHURCH,
    standalone: true,
    element: <MemberProfilePage />,
    roles: GENERAL_ADMIN,
    list: MEMBERS_LIST,
  },
  {
    path: `${AppRoute.Members}/:id/:section`,
    module: CHURCH,
    standalone: true,
    element: <MemberProfilePage />,
    roles: GENERAL_ADMIN,
    list: MEMBERS_LIST,
  },
  { path: AppRoute.Ministries, module: CHURCH, element: <MinistriesPage />, roles: GENERAL_ADMIN },
  { path: AppRoute.SmallGroups, module: CHURCH, element: <SmallGroupsPage />, roles: GENERAL_ADMIN },
  {
    path: `${AppRoute.SmallGroups}/:id`,
    module: CHURCH,
    element: <CommunityGroupDetailPage type="pgs" />,
    roles: GENERAL_ADMIN,
    backShell: true,
  },
  {
    path: `${AppRoute.Ministries}/:id`,
    module: CHURCH,
    element: <CommunityGroupDetailPage type="ministerios" />,
    roles: GENERAL_ADMIN,
    backShell: true,
  },
  { path: AppRoute.Volunteers, module: CHURCH, element: <VolunteersPage />, roles: LEADERSHIP_ROLES },
  { path: `${AppRoute.Forms}/*`, element: <FormsRoutes />, roles: GENERAL_ADMIN, backShell: isFormsDetail },

  { path: AppRoute.Reports, element: <ReportsPage />, roles: LEADERSHIP_ROLES },
  { path: AppRoute.CouncilsHistory, element: <CouncilsPage />, roles: LEADERSHIP_ROLES, backShell: true },
  { path: `${AppRoute.CouncilsHistory}/:id`, element: <CouncilRosterPage />, roles: LEADERSHIP_ROLES, backShell: true },
];

function targetOf(pathname: string): RouteTarget | undefined {
  const match = matchRoutes(PRIVATE_ROUTES, pathname)?.[0];
  if (!match) return undefined;
  const { route, params } = match;
  return route.list && !isEntityId(params.id) ? route.list : route;
}

export function hasBackShell(pathname: string): boolean {
  const flag = targetOf(pathname)?.backShell;
  return typeof flag === 'function' ? flag(pathname) : !!flag;
}

export function isWide(pathname: string): boolean {
  return !!targetOf(pathname)?.wide;
}

export function isStandalone(pathname: string): boolean {
  return !!targetOf(pathname)?.standalone || hasBackShell(pathname);
}

export function moduleOf(pathname: string): SystemModule {
  return matchRoutes(PRIVATE_ROUTES, pathname)?.[0]?.route.module ?? SystemModule.Integration;
}

export function canAccess(role: string | undefined, pathname: string): boolean {
  const target = targetOf(pathname);
  if (!target || !role) return false;
  return !target.roles || target.roles.some((allowed) => allowed === role);
}
