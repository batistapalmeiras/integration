// Local
import { queryKeys } from '../../../lib/queryKeys';
import { loadTeacherOverview } from '../services/overview';
import { useOverview } from './useOverview';

export const useTeacherOverview = () => useOverview(queryKeys.teacherDashboard, loadTeacherOverview);
