// Local
import { queryKeys } from '../../../shared/lib/queryKeys';
import { loadTeacherOverview } from '../services/overview';
import { useOverview } from './useOverview';

export const useTeacherOverview = () => useOverview(queryKeys.teacherDashboard, loadTeacherOverview);
