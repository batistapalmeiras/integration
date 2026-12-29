export interface IParticipation {
  title: string;
  photo: string;
  photoAlt: string;
  paragraphs: string[];
}

export interface IStatement {
  title: string;
  text: string;
}

export interface ISeries {
  id: string;
  title: string;
  videos: number;
}
