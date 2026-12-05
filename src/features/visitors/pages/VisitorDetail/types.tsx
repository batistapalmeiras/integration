// Libs
import { LucideIcon } from 'lucide-react';
// Local
import { CreateVisitorFormValues } from '../../model/schemas';
import { Person } from '../../model/types';

export interface IntegrationClassState {
  lessons: { id: string; number: number; date: string }[];
  attendanceByLesson: Record<string, { id: string; attended: boolean }>;
  attendedCount: number;
}

export interface StageCardSummary {
  icon: LucideIcon;
  title: string;
  text: string;
}

export interface IUseDialogsProps {
  person: Person;
  canManage: boolean;
  onSave: (values: CreateVisitorFormValues) => Promise<unknown>;
  onArchive: () => Promise<unknown>;
  onReactivate: () => Promise<unknown>;
  onDelete: () => Promise<unknown>;
}
