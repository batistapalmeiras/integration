// React
import { Navigate } from 'react-router-dom';
// Libs
import { useAuthCtx } from 'bp-kit';
// Local
import { useRole } from '../features/access';
import { UserRole } from '../shared/types/enums';
import { AppRoute } from './paths';

interface IProtectedRouteProps {
  children: React.ReactNode;
  roles?: UserRole[];
}

export function ProtectedRoute({ children, roles }: IProtectedRouteProps) {
  const { user, loading } = useAuthCtx();
  const role = useRole();

  if (loading) return null;
  if (!user) return <Navigate to={AppRoute.Login} replace />;
  if (roles && !(roles as string[]).includes(role ?? '')) return <Navigate to={AppRoute.Dashboard} replace />;

  return <>{children}</>;
}
