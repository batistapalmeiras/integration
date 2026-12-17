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
import { FlagRecipient } from '../../../model/types';
import { FlagShareChecklist } from './FlagShareChecklist';

type SpouseOffer =
  | { kind: 'flags'; action: 'add' | 'remove'; flags: MemberFlag[]; recipients: FlagRecipient[] }
  | { kind: 'address'; address: MemberAddress };

const flagNamesOf = (flags: MemberFlag[]) => flags.map((flag) => MEMBER_FLAG_LABELS[flag].toLowerCase()).join(' e ');

const offerTitle = (offer: SpouseOffer) => (offer.kind === 'address' ? 'Endereço salvo' : 'Sinalização salva');

function offerQuestion(offer: SpouseOffer): string {
  if (offer.kind === 'address') return 'Atualizar o endereço também?';
  const names = flagNamesOf(offer.flags);
  if (offer.action === 'add') return `Marcar também como ${names}?`;
  return offer.recipients.length > 1 ? `Também estão como ${names}. Desmarcar?` : `Também está como ${names}. Desmarcar?`;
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
  childRelatives?: Pick<Relative, 'id' | 'name'>[];
  close: () => void;
}

export function EditSectionModal({
  personId,
  record,
  section,
  optionalPhone,
  flags,
  spouse,
  childRelatives = [],
  close,
}: IEditSectionModalProps) {
  const { show: showToast, toast } = useToast();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting, isDirty },
  } = useForm<MemberRecord>({ resolver: sectionResolver(section, optionalPhone), defaultValues: record });

  const { saveFlags, flagsOf, shareFlags, activeMembersAmong } = useFlagActions();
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
    if (section.id === 'address') return spouse && isDirty ? { kind: 'address', address: values } : null;
    return flags ? familyFlagOffer(flags) : null;
  };

  const familyFlagOffer = async (current: MemberFlag[]): Promise<SpouseOffer | null> => {
    const added = nextFlags.filter((flag) => !current.includes(flag));
    const removed = flaggable ? current.filter((flag) => !nextFlags.includes(flag)) : [];
    if (added.length === 0 && removed.length === 0) return null;
    const relatives = await flaggableRelatives();

    if (added.length > 0) {
      const recipients = relatives.map((relative) => ({ ...relative, flags: added }));
      return recipients.length > 0 ? { kind: 'flags', action: 'add', flags: added, recipients } : null;
    }

    const recipients = (
      await Promise.all(
        relatives.map(async (relative) => {
          const relativeFlags = await flagsOf(relative.id);
          return { ...relative, flags: removed.filter((flag) => relativeFlags.includes(flag)) };
        }),
      )
    ).filter((recipient) => recipient.flags.length > 0);

    return recipients.length > 0 ? { kind: 'flags', action: 'remove', flags: removed, recipients } : null;
  };

  const flaggableRelatives = async (): Promise<Pick<Relative, 'id' | 'name'>[]> => {
    const activeChildIds = await activeMembersAmong(childRelatives.map((child) => child.id));
    return [...(spouse ? [spouse] : []), ...childRelatives.filter((child) => activeChildIds.includes(child.id))];
  };

  const applyOffer = async (offer: SpouseOffer, selected: FlagRecipient[]) => {
    setSharing(true);

    try {
      if (offer.kind === 'address') {
        if (spouse) await saveAddress(spouse.id, offer.address);
      } else {
        for (const recipient of selected) await shareFlags(offer.action, recipient.id, recipient.flags);
      }

      close();
    } catch (e) {
      setSharing(false);
      showToast(errorMessage(e) ?? 'Não foi possível salvar as alterações dos familiares.');
    }
  };

  if (spouseOffer) {
    const recipients = spouseOffer.kind === 'flags' ? spouseOffer.recipients : [];
    const single = spouseOffer.kind === 'address' ? spouse : recipients.length === 1 ? recipients[0] : null;

    return (
      <>
        <ModalTitle onClose={close}>{offerTitle(spouseOffer)}</ModalTitle>
        {single ? (
          <YesNoPrompt
            label={offerQuestion(spouseOffer)}
            subject={single.name}
            disabled={sharing}
            yesLabel={`${offerYes(spouseOffer)} ${firstNameOf(single.name)}`}
            noLabel="Não"
            onChange={(apply) => (apply ? applyOffer(spouseOffer, recipients) : close())}
          />
        ) : (
          <FlagShareChecklist
            question={offerQuestion(spouseOffer)}
            confirmLabel={offerYes(spouseOffer)}
            recipients={recipients}
            busy={sharing}
            onConfirm={(selected) => applyOffer(spouseOffer, selected)}
            onSkip={close}
          />
        )}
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
