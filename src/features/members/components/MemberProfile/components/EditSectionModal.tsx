// React
import { useState } from 'react';
import { useForm } from 'react-hook-form';
// Libs
import { Button, firstNameOf, Form, ModalActions, ModalTitle, useToast, YesNoPrompt } from 'bp-kit';
import { Save } from 'lucide-react';
// Components
import { FilterGroup } from '../../../../../shared/components/FiltersSheet';
import { SectionDivider } from '../../../../../shared/components/FormLayout';
import { SwitchRow } from '../../../../../shared/components/SwitchRow';
// Local
import { MEMBER_FLAG_DESCRIPTIONS, MEMBER_FLAG_LABELS, MEMBER_FLAGS, MemberFlag } from '../../../../../shared/domain/memberFlags';
import { MemberAddress, MemberRecord } from '../../../../../shared/domain/memberRecords';
import {
  RecordSection,
  RecordSectionFields,
  saveAddress,
  saveRecord,
  sectionResolver,
} from '../../../../memberRecord';
import { errorMessage } from '../../../../../shared/lib/queryCache';
import { sameItems } from '../../../../../shared/lib/sameItems';
import { Relative } from '../../../../../shared/domain/family';
import { useFlagActions } from '../../../hooks/useFlagActions';

type SpouseOffer =
  | { kind: 'flags'; action: 'add' | 'remove'; flags: MemberFlag[] }
  | { kind: 'address'; address: MemberAddress };

const flagNamesOf = (flags: MemberFlag[]) => flags.map((flag) => MEMBER_FLAG_LABELS[flag].toLowerCase()).join(' e ');

const offerTitle = (offer: SpouseOffer) => (offer.kind === 'address' ? 'Endereço salvo' : 'Sinalização salva');

function offerQuestion(offer: SpouseOffer): string {
  if (offer.kind === 'address') return 'Atualizar o endereço também?';
  const names = flagNamesOf(offer.flags);
  return offer.action === 'add' ? `Marcar também como ${names}?` : `Também está como ${names}. Desmarcar?`;
}

function offerYes(offer: SpouseOffer): string {
  if (offer.kind === 'address') return 'Sim, atualizar';
  return offer.action === 'add' ? 'Sim, marcar' : 'Sim, desmarcar';
}

interface IEditSectionModalProps {
  personId: string;
  record: MemberRecord;
  section: RecordSection;
  optionalPhone: boolean;
  flags?: MemberFlag[];
  spouse?: Pick<Relative, 'id' | 'name'> | null;
  close: () => void;
}

export function EditSectionModal({ personId, record, section, optionalPhone, flags, spouse, close }: IEditSectionModalProps) {
  const { show: showToast, toast } = useToast();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting, isDirty },
  } = useForm<MemberRecord>({ resolver: sectionResolver(section, optionalPhone), defaultValues: record });

  const { saveFlags, flagsOf, shareFlags } = useFlagActions();
  const [checkedFlags, setCheckedFlags] = useState(flags ?? []);
  const flaggable = !!flags && watch('membershipStatus') === 'active';
  const nextFlags = flaggable ? checkedFlags : [];
  const flagsChanged = !!flags && !sameItems(nextFlags, flags);
  const [spouseOffer, setSpouseOffer] = useState<SpouseOffer | null>(null);
  const [sharing, setSharing] = useState(false);

  const toggleFlag = (flag: MemberFlag) =>
    setCheckedFlags((current) =>
      current.includes(flag) ? current.filter((item) => item !== flag) : [...current, flag],
    );

  const submit = handleSubmit(async (values) => {
    try {
      if (isDirty) await saveRecord(personId, values);

      if (flags && flagsChanged) {
        await saveFlags(personId, flags, nextFlags);
      }

      const offer = await spouseOfferAfterSave(values);

      if (offer) {
        setSpouseOffer(offer);
        return;
      }

      close();
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível salvar.');
    }
  });

  const spouseOfferAfterSave = async (values: MemberRecord): Promise<SpouseOffer | null> => {
    if (!spouse) return null;
    if (section.id === 'address') return isDirty ? { kind: 'address', address: values } : null;
    return flags ? spouseFlagOffer(spouse.id, flags) : null;
  };

  const spouseFlagOffer = async (spouseId: string, current: MemberFlag[]): Promise<SpouseOffer | null> => {
    const added = nextFlags.filter((flag) => !current.includes(flag));
    if (added.length > 0) return { kind: 'flags', action: 'add', flags: added };
    const removed = flaggable ? current.filter((flag) => !nextFlags.includes(flag)) : [];
    if (removed.length === 0) return null;
    const spouseFlags = await flagsOf(spouseId);
    const shared = removed.filter((flag) => spouseFlags.includes(flag));
    return shared.length > 0 ? { kind: 'flags', action: 'remove', flags: shared } : null;
  };

  const applyToSpouse = async (offer: SpouseOffer) => {
    if (!spouse) return;
    setSharing(true);

    try {
      if (offer.kind === 'address') {
        await saveAddress(spouse.id, offer.address);
      } else {
        await shareFlags(offer.action, spouse.id, offer.flags);
      }

      close();
    } catch (e) {
      setSharing(false);
      showToast(errorMessage(e) ?? `Não foi possível salvar as alterações de ${spouse.name}.`);
    }
  };

  if (spouse && spouseOffer) {
    return (
      <>
        <ModalTitle onClose={close}>{offerTitle(spouseOffer)}</ModalTitle>
        <YesNoPrompt
          label={offerQuestion(spouseOffer)}
          subject={spouse.name}
          disabled={sharing}
          yesLabel={`${offerYes(spouseOffer)} ${firstNameOf(spouse.name)}`}
          noLabel="Não"
          onChange={(apply) => (apply ? applyToSpouse(spouseOffer) : close())}
        />
        {toast}
      </>
    );
  }

  return (
    <>
      <ModalTitle onClose={close}>{section.title}</ModalTitle>
      <Form onSubmit={submit}>
        <RecordSectionFields section={section} control={control} setValue={setValue} />
        {flaggable && (
          <SectionDivider aria-label="Sinalizações" role="region">
            <FilterGroup>
              {MEMBER_FLAGS.map((flag) => (
                <SwitchRow
                  key={flag}
                  title={MEMBER_FLAG_LABELS[flag]}
                  hint={MEMBER_FLAG_DESCRIPTIONS[flag]}
                  checked={checkedFlags.includes(flag)}
                  onChange={() => toggleFlag(flag)}
                />
              ))}
            </FilterGroup>
          </SectionDivider>
        )}
        <ModalActions>
          <Button type="submit" variant="primary" loading={isSubmitting} disabled={(!isDirty && !flagsChanged)}>
            <Save size={16} />
            Salvar
          </Button>
        </ModalActions>
      </Form>
      {toast}
    </>
  );
}
