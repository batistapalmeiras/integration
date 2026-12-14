// Libs
import { LinkButton } from 'bp-kit';
import { Pencil } from 'lucide-react';
// Components
import { Field, FieldLabel, Fields, FieldValue, PanelHeader, PanelTitle } from '../../../shared/components/Panel';
// Local
import { CouncilDate } from '../../../shared/domain/councils';
import { MemberRecord } from '../../../shared/domain/memberRecords';
import { displayValue, RecordSection } from '../../memberRecord';
import { RecordBlock } from '../styles/MemberProfile';

interface InfoField {
  label: string;
  value: string;
  wide?: boolean;
}

interface IRecordPanelBlockProps {
  section: RecordSection;
  record: MemberRecord;
  councils: CouncilDate[];
  onEdit: () => void;
}

export function RecordPanelBlock({ section, record, councils, onEdit }: IRecordPanelBlockProps) {
  const fields: InfoField[] = section.fields.map((field) => ({
    label: field.label,
    value: displayValue(record, field, councils),
    wide: field.wide || field.kind === 'textarea',
  }));

  return (
    <RecordBlock>
      <PanelHeader>
        <PanelTitle>{section.title}</PanelTitle>
        <LinkButton icon={<Pencil size={14} />} onClick={onEdit}>
          Editar
        </LinkButton>
      </PanelHeader>
      {section.summary ? (
        <SummaryLines lines={section.summary(record)} />
      ) : (
        <Fields>
          {fields.map((field) => (
            <Field key={field.label} $wide={!!field.wide}>
              <FieldLabel>{field.label}</FieldLabel>
              <FieldValue $empty={!field.value}>{field.value || '—'}</FieldValue>
            </Field>
          ))}
        </Fields>
      )}
    </RecordBlock>
  );
}

function SummaryLines({ lines }: { lines: string[] }) {
  if (lines.length === 0)
    return (
      <FieldValue as="p" $empty>
        —
      </FieldValue>
    );
  return (
    <FieldValue as="p" $empty={false}>
      {lines.join(' · ')}
    </FieldValue>
  );
}
