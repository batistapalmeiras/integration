export interface VisitorEvent {
  event: string;
  at: string;
  authorName: string | null;
  fields: string[];
  lesson: number | null;
  cohort: string | null;
}

export interface MemberEvent {
  event: string;
  at: string;
  authorName: string | null;
  name: string | null;
  role: string | null;
  relation: string | null;
  gender: string | null;
  from: string | null;
  to: string | null;
  flag: string | null;
  fields: string[];
}
