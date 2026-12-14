// React
import { ComponentType } from 'react';
// Local
import { useRole } from '../access';
import { EffectiveRole, UserRole } from '../../shared/types/enums';
import { AdminDashboard } from './pages/AdminDashboard';
import { IntegrationTeamDashboard } from './pages/IntegrationTeamDashboard';
import { GeneralAdminDashboard } from './pages/GeneralAdminDashboard';
import { TeacherDashboard } from './pages/TeacherDashboard';

const DASHBOARD_BY_ROLE: Record<EffectiveRole, ComponentType> = {
  [UserRole.GeneralAdmin]: GeneralAdminDashboard,
  [UserRole.Admin]: AdminDashboard,
  [UserRole.IntegrationTeam]: IntegrationTeamDashboard,
  [UserRole.Teacher]: TeacherDashboard,
};

export function DashboardPage() {
  const role = useRole();
  const Dashboard = DASHBOARD_BY_ROLE[role as EffectiveRole];
  return Dashboard ? <Dashboard /> : null;
}
