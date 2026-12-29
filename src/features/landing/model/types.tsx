export interface IParticipation {
  title: string;
  anchor: string;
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

export interface IFooterColumn {
  title: string;
  links: { label: string; target: string }[];
}
