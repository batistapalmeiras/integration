// React
import { ComponentType, lazy } from 'react';
// Local
import { markPageLoaded } from '../pwa';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function lazyPage<Module extends Record<Key, ComponentType<any>>, Key extends keyof Module>(
  load: () => Promise<Module>,
  key: Key,
) {
  return lazy(() =>
    load().then((module) => {
      markPageLoaded();
      return { default: module[key] };
    }),
  );
}

export const LoginPage = lazyPage(() => import('../features/access/pages/Auth'), 'LoginPage');
export const ForgotPasswordPage = lazyPage(() => import('../features/access/pages/Auth'), 'ForgotPasswordPage');
export const ResetPasswordPage = lazyPage(() => import('../features/access/pages/Auth'), 'ResetPasswordPage');
export const AuthPages = lazyPage(() => import('../features/access/pages/Auth'), 'AuthPages');

export const IntegrationSignupPage = lazyPage(() => import('../features/integrationSignup'), 'IntegrationSignupPage');
export const MakeupAttendancePage = lazyPage(() => import('../features/makeupAttendance'), 'MakeupAttendancePage');
export const MembershipInterestPage = lazyPage(() => import('../features/membershipForm/pages/MembershipInterest'), 'MembershipInterestPage');
export const MembershipSignupPage = lazyPage(() => import('../features/membershipForm/pages/MembershipSignup'), 'MembershipSignupPage');
export const MemberUpdatePage = lazyPage(() => import('../features/memberUpdate'), 'MemberUpdatePage');

export const DashboardPage = lazyPage(() => import('../features/dashboard'), 'DashboardPage');
export const ProfilePage = lazyPage(() => import('../features/members/pages/Profile'), 'ProfilePage');
export const ViewRolePage = lazyPage(() => import('../features/members/pages/ViewRole'), 'ViewRolePage');

export const VisitorsPage = lazyPage(() => import('../features/visitors/pages/VisitorList'), 'VisitorsPage');
export const ArchivedVisitorsPage = lazyPage(() => import('../features/visitors/pages/ArchivedVisitors'), 'ArchivedVisitorsPage');
export const VisitorDetailPage = lazyPage(() => import('../features/visitors/pages/VisitorDetail'), 'VisitorDetailPage');
export const VisitorInfoPage = lazyPage(() => import('../features/visitors/pages/VisitorInfo'), 'VisitorInfoPage');
export const CoffeePage = lazyPage(() => import('../features/coffee/pages/Coffee'), 'CoffeePage');
export const ClassesPage = lazyPage(() => import('../features/classes/pages/Classes'), 'ClassesPage');
export const CouncilQueuePage = lazyPage(() => import('../features/councils/pages/CouncilQueue'), 'CouncilQueuePage');
export const ConfirmMemberPage = lazyPage(() => import('../features/visitors/pages/ConfirmMember'), 'ConfirmMemberPage');

export const MembersPage = lazyPage(() => import('../features/members/pages/MemberList'), 'MembersPage');
export const MemberProfilePage = lazyPage(() => import('../features/members/pages/MemberProfile'), 'MemberProfilePage');
export const ConsolidationPage = lazyPage(() => import('../features/consolidation/pages/Queue'), 'ConsolidationPage');
export const ConsolidationHistoryPage = lazyPage(
  () => import('../features/consolidation/pages/History'),
  'ConsolidationHistoryPage',
);
export const BirthdaysPage = lazyPage(() => import('../features/birthdays'), 'BirthdaysPage');
export const NeighborhoodMapPage = lazyPage(() => import('../features/members/pages/NeighborhoodMap'), 'NeighborhoodMapPage');
export const MinistriesPage = lazyPage(() => import('../features/community/pages/Ministries'), 'MinistriesPage');
export const SmallGroupsPage = lazyPage(() => import('../features/community/pages/SmallGroups'), 'SmallGroupsPage');
export const CommunityGroupDetailPage = lazyPage(
  () => import('../features/community/pages/GroupDetail'),
  'CommunityGroupDetailPage',
);
export const VolunteersPage = lazyPage(() => import('../features/volunteers'), 'VolunteersPage');

export const ReportsPage = lazyPage(() => import('../features/reports'), 'ReportsPage');
export const CoffeeHistoryPage = lazyPage(
  () => import('../features/coffee/pages/CoffeeHistory'),
  'CoffeeHistoryPage',
);
export const CoffeeRosterPage = lazyPage(
  () => import('../features/coffee/pages/CoffeeRoster'),
  'CoffeeRosterPage',
);
export const CouncilsPage = lazyPage(() => import('../features/councils/pages/Councils'), 'CouncilsPage');
export const CouncilRosterPage = lazyPage(
  () => import('../features/councils/pages/CouncilRoster'),
  'CouncilRosterPage',
);
export const CohortsListPage = lazyPage(() => import('../features/classes/pages/CohortList'), 'CohortsListPage');
export const CohortRosterPage = lazyPage(
  () => import('../features/classes/pages/CohortRoster'),
  'CohortRosterPage',
);

export const FormsRoutes = lazyPage(() => import('../features/forms'), 'FormsRoutes');
export const FormPublicPage = lazyPage(() => import('../features/forms/pages/FormPublic'), 'FormPublicPage');
