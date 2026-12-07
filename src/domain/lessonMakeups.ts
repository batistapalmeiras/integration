const INTRODUCTION_VIDEO_ID = 'b8XTKYmQXIw';
const FINAL_GUIDANCE_VIDEO_ID = 'e2N5G5w2Je4';

const MAKEUP_VIDEO_IDS: Record<number, string> = {
  1: '8MecqTC18ts',
  2: 'PzuJvUBnNE8',
  3: '5A7wuK7RBp0',
  4: 'OEdPh6MnM9M',
};

export interface MakeupVideo {
  title: string;
  videoId: string;
}

export function getMakeupVideos(lessonNumbers: number[]): MakeupVideo[] {
  const lessonVideos = lessonNumbers.flatMap((lessonNumber) => {
    const videoId = MAKEUP_VIDEO_IDS[lessonNumber];
    return videoId ? [{ title: `Aula ${lessonNumber}`, videoId }] : [];
  });
  return [
    { title: 'Introdução', videoId: INTRODUCTION_VIDEO_ID },
    ...lessonVideos,
    { title: 'Orientações finais', videoId: FINAL_GUIDANCE_VIDEO_ID },
  ];
}

export function lessonsLabel(lessonNumbers: number[], withArticle = false): string {
  const plural = lessonNumbers.length > 1;
  const numbers = lessonNumbers.length > 1
    ? `${lessonNumbers.slice(0, -1).join(', ')} e ${lessonNumbers[lessonNumbers.length - 1]}`
    : `${lessonNumbers[0]}`;
  const label = `${plural ? 'Aulas' : 'Aula'} ${numbers}`;
  if (!withArticle) return label;
  return `${plural ? 'as' : 'a'} ${label}`;
}

export interface LessonMakeup {
  lessonNumber: number;
  cohortName: string;
  notes: string | null;
}

export interface MakeupNote extends LessonMakeup {
  personId: string;
  personName: string;
}
