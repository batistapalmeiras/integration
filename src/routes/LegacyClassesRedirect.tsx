// React
import { Navigate, useLocation } from 'react-router-dom';
// Local
import { AppRoute } from './paths';

export const LEGACY_CLASSES_PATH = '/turma';

export function LegacyClassesRedirect() {
  const { pathname, search } = useLocation();
  return <Navigate to={`${AppRoute.Classes}${pathname.slice(LEGACY_CLASSES_PATH.length)}${search}`} replace />;
}
