// Components
import { EntryGrid } from '../../../../shared/components/FormLayout';
// Local
import { InfoEntry } from '../../model/types';
import { DetailLabel, SensitiveBlock, SensitiveValue } from '../../styles/EntryList';

export function EntryList({ entries }: { entries: InfoEntry[] }) {
  return (
    <EntryGrid>
      {entries.map((item) => (
        <SensitiveBlock key={item.label} $wide={item.wide}>
          {item.label && <DetailLabel>{item.label}</DetailLabel>}
          <SensitiveValue $muted={!item.answered}>{item.value}</SensitiveValue>
        </SensitiveBlock>
      ))}
    </EntryGrid>
  );
}
