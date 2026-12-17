interface CommunityAnswers {
  wants_small_group: string | null;
  ministry_interests: string[] | null;
}

export interface CommunityDeclines {
  smallGroup: boolean;
  ministry: boolean;
}

export function communityDeclines(answers: CommunityAnswers | null): CommunityDeclines {
  const ministries = answers?.ministry_interests;
  return {
    smallGroup: answers?.wants_small_group === 'not_now',
    ministry: Array.isArray(ministries) && ministries.length === 0,
  };
}

export function hasCompletedLessons(lessonsAttended: number, lessonsTotal: number): boolean {
  return lessonsTotal > 0 && lessonsAttended >= lessonsTotal;
}
