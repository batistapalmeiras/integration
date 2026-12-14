// React
import { ReactNode } from 'react';
// Local
import { hasCompletedLessons } from '../../domain/membership';
import { TonePill } from '../StatusPill';

interface ILessonProgressPillProps {
  attended: number;
  total: number;
  children: ReactNode;
}

export function LessonProgressPill({ attended, total, children }: ILessonProgressPillProps) {
  return <TonePill $tone={hasCompletedLessons(attended, total) ? 'success' : 'neutral'}>{children}</TonePill>;
}
