// Libs
import { LinkButton } from 'bp-kit';
import { Pencil } from 'lucide-react';
// Local
import { GENDER_LABELS, MARITAL_STATUS_LABELS, PROFESSION_LABELS } from '../../../shared/domain/memberRecords';
import { YES_NO_LABELS } from '../../../shared/domain/text';
import { ENTRY_TYPE_LABELS, WANTS_SMALL_GROUP_LABELS } from '../../../shared/types/church';
import { SmallGroupOption } from '../../../shared/domain/publicMembership';
import { smallGroupLabel } from '../model/groups';
import { LAST_CHURCH_PROMPTS, STEP_TITLES, WANTS_TO_SERVE_LABELS } from '../model/constants';
import { MembershipFormValues } from '../model/types';
import { PhotoPreview } from '../styles/index';
import { ReviewHeader, ReviewItem, ReviewList, ReviewSection, ReviewTitle } from '../styles/ReviewStep';
import { MemberPhoto } from '../../../shared/components/MemberPhoto';
import { FramedPhoto } from '../../memberPhoto';

const PHOTO_STEP = 1;
const REVIEW_PHOTO_SIZE = 96;
import { formatDate } from '../../../shared/domain/dates';

interface IReviewStepProps {
  values: MembershipFormValues;
  smallGroups: SmallGroupOption[] | null;
  onEdit: (step: number) => void;
}

type Row = [label: string, value: string, wide?: boolean];

function label<K extends string>(labels: Record<K, string>, value: K | ''): string {
  return value ? labels[value] : '';
}

function reviewRows(values: MembershipFormValues, smallGroups: SmallGroupOption[] | null): Row[][] {
  const smallGroup = smallGroups?.find((group) => group.id === values.smallGroupId);

  const filled = (parts: string[], separator: string) =>
    parts
      .map((part) => part.trim())
      .filter(Boolean)
      .join(separator);

  const address = filled(
    [
      filled([filled([values.street, values.number], ', '), values.complement], ' — '),
      values.neighborhood,
      filled([values.city, values.state.toUpperCase()], '/'),
      values.zip,
    ],
    ' · ',
  );

  return [
    [
      ['Nome completo', values.name],
      ['Sexo', label(GENDER_LABELS, values.gender)],
      ['CPF', values.cpf],
      ['Data de nascimento', values.birthDate && formatDate(values.birthDate)],
      ['Estado civil', label(MARITAL_STATUS_LABELS, values.maritalStatus)],
      ['Profissão', label(PROFESSION_LABELS, values.profession)],
    ],
    [],
    [
      ['E-mail', values.email],
      ['Telefone', values.phone],
      ['Endereço', address, true],
    ],
    [
      ['Forma de entrada', label(ENTRY_TYPE_LABELS, values.entryType)],
      ...(values.entryType !== 'baptism' ? ([['Igreja de batismo', values.baptismChurch]] as Row[]) : []),
      [values.entryType ? LAST_CHURCH_PROMPTS[values.entryType].review : 'Igreja anterior', values.lastChurch],
    ],
    [['Estatuto', values.statuteAgreed ? 'Declarou estar de acordo' : '']],
    [
      [
        'Ministérios',
        values.wantsToServe === 'no' ? WANTS_TO_SERVE_LABELS.no : values.ministryInterests.join(', '),
        true,
      ],
      [
        'Pequeno Grupo',
        values.wantsSmallGroup === 'already' && smallGroup
          ? `Já faço — ${smallGroupLabel(smallGroup)}`
          : label(WANTS_SMALL_GROUP_LABELS, values.wantsSmallGroup),
      ],
      [
        'Sociedade secreta',
        values.secretSociety === 'yes'
          ? `Sim — ${values.secretSocietyName}`
          : label(YES_NO_LABELS, values.secretSociety),
      ],
      ['Mensagem', values.membershipNote, true],
    ],
  ];
}

export function ReviewStep({ values, smallGroups, onEdit }: IReviewStepProps) {
  return (
    <>
      {reviewRows(values, smallGroups).map((rows, step) => (
        <ReviewSection key={STEP_TITLES[step]}>
          <ReviewHeader>
            <ReviewTitle>{STEP_TITLES[step]}</ReviewTitle>
            <LinkButton type="button" onClick={() => onEdit(step)}>
              <Pencil size={14} />
              Corrigir
            </LinkButton>
          </ReviewHeader>
          {step === PHOTO_STEP && (
            <PhotoPreview>
              {values.photo ? (
                <FramedPhoto source={values.photo.source} frame={values.photo.frame} size={REVIEW_PHOTO_SIZE} />
              ) : (
                <MemberPhoto url={null} size={REVIEW_PHOTO_SIZE} />
              )}
            </PhotoPreview>
          )}
          <ReviewList>
            {rows.map(([rowLabel, value, wide]) => (
              <ReviewItem key={rowLabel} $wide={wide}>
                <dt>{rowLabel}</dt>
                <dd>{value.trim() || 'Não informado'}</dd>
              </ReviewItem>
            ))}
          </ReviewList>
        </ReviewSection>
      ))}
    </>
  );
}
