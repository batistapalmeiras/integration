// Components
import { PageHeader } from '../../../shared/components/PageHeader';
// Local
import { EntryList, InfoEntry } from '../../visitors';

interface IAnswersSectionsProps {
  sections: { title: string; entries: InfoEntry[] }[];
}

export function AnswersSections({ sections }: IAnswersSectionsProps) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.title} aria-label={section.title}>
          <PageHeader title={section.title} />
          <EntryList entries={section.entries} />
        </section>
      ))}
    </>
  );
}
