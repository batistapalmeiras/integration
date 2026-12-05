// React
// Libs
import { Empty, LinkButton, Skeleton, useModal } from 'bp-kit';
import { Camera, ImagePlus, HeartHandshake, Pencil, UsersRound } from 'lucide-react';
// Components
import { MEMBER_PHOTO_SIZE, MemberPhoto } from '../../../../components/MemberPhoto';
import { NotesPanel } from '../../../../components/NotesPanel';
import { PageHeader } from '../../../../components/PageHeader';
import { Field, FieldLabel, Fields, FieldValue, Panel, PanelHeader, PanelTitle } from '../../../../components/Panel';
// Local
import { InfoLine, InfoPanel } from '../../../../components/InfoLine';
import { MembershipAlerts } from '../../../../components/MembershipAlerts';
import { CouncilDate } from '../../../../domain/councils';
import { DirectSignupFlag } from '../../../../components/DirectSignupFlag';
import { TonePill } from '../../../../components/StatusPill';
import { isDirectSignup } from '../../../../domain/origin';
import {
  canLeavePhoneEmpty,
  MemberRecord,
  MEMBERSHIP_STATUS_LABELS,
  MEMBERSHIP_STATUS_TONES,
} from '../../../../domain/memberRecords';
import { displayValue, MEMBER_RECORD_SECTIONS, RecordSection } from '../../../memberRecord';
import { useMemberPhotoUrls } from '../../../../queries/memberPhotos';
import { useFamily, useMemberPage, usePersonNotes } from '../../../../queries/person';
import { useMinistries, useSmallGroups } from '../../../../queries/reference';
import { useMemberActions } from '../../hooks/useMemberActions';
import { HeroCards, HeroFrame, HeroGrid, HeroStatus, HeroTitle, PhotoBadge, PhotoButton, RecordBlock, RecordColumn, RecordColumns, RecordContent } from '../../styles/MemberProfile';
import { GroupChecklistModal } from './components/GroupChecklistModal';
import { MemberFlagsCard } from './components/MemberFlagsCard';
import { EditSectionModal } from './components/EditSectionModal';
import { AccessRolePill } from './components/AccessRolePill';
import { FamilyModal } from './components/FamilyModal';
import { FamilyPanel } from './components/FamilyPanel';
import { GroupNames } from './components/GroupNames';
import { MemberHistory } from './components/MemberHistory';
import { PhotoModal } from './components/PhotoModal';
import { RegistrationConfirmation } from './components/RegistrationConfirmation';

const MEMBERSHIP_SECTION = 'membership';
const CADASTRO_SECTIONS = ['contact', 'personal', 'address'];
const CHURCH_SECTION = 'church';

const MEMBERSHIP = MEMBER_RECORD_SECTIONS.find((section) => section.id === MEMBERSHIP_SECTION);
const CADASTRO = MEMBER_RECORD_SECTIONS.filter((section) => CADASTRO_SECTIONS.includes(section.id));
const CHURCH = MEMBER_RECORD_SECTIONS.find((section) => section.id === CHURCH_SECTION);

interface IMemberProfileProps {
  id: string;
}

export function MemberProfile({ id }: IMemberProfileProps) {
  const { open, close, modal } = useModal('drawer', { fullScreenOnMobile: true });
  const familyModal = useModal('drawer', { fullScreenOnMobile: true });
  const pageQuery = useMemberPage(id);
  const allSmallGroups = useSmallGroups().data ?? [];
  const allMinistries = useMinistries().data ?? [];
  const notesQuery = usePersonNotes(id);
  const family = useFamily(id).data;
  const { saveCommunity } = useMemberActions(id);
  const page = pageQuery.data ?? null;
  const photo = page?.info.photo ?? null;
  const photoUrl = useMemberPhotoUrls(photo ? [photo] : [], ['photo']).data?.photo[id] ?? null;
  const loadError = pageQuery.error;

  if (loadError) return <Empty title="Membro não encontrado" description={loadError} />;
  if (!page) return <Skeleton $h="320px" />;

  const { record, info, community, flags, registrationConfirmedAt } = page;
  const councils = info.council ? [info.council] : [];
  const smallGroups = community.smallGroupNames;
  const ministries = community.ministryNames;
  const notes = notesQuery.data ?? [];
  const spouse = family?.find((relative) => relative.relation === 'spouse') ?? null;

  const smallGroupRoles = (groupId: string) => [
    ...(community.leaderOfSmallGroupIds.includes(groupId) ? ['Líder'] : []),
    ...(community.hostOfSmallGroupIds.includes(groupId) ? ['Anfitrião'] : []),
  ];

  const ministryRoles = (ministryId: string) => (community.leaderOfMinistryIds.includes(ministryId) ? ['Líder'] : []);

  const smallGroupsWithRoles = community.smallGroupIds.map((groupId, index) => ({
    id: groupId,
    name: community.smallGroupNames[index],
    roles: smallGroupRoles(groupId),
  }));

  const ministriesWithRoles = community.ministryIds.map((ministryId, index) => ({
    id: ministryId,
    name: community.ministryNames[index],
    roles: ministryRoles(ministryId),
  }));

  const editSmallGroups = () =>
    open(
      <GroupChecklistModal
        title="Pequenos Grupos"
        emptyText="Nenhum Pequeno Grupo cadastrado."
        searchPlaceholder="Buscar pelo Pequeno Grupo…"
        groups={allSmallGroups.map((group) => ({ ...group, roles: smallGroupRoles(group.id) }))}
        selected={community.smallGroupIds}
        onSave={(ids) => saveCommunity(ids, community.ministryIds)}
        close={close}
      />,
    );

  const editMinistries = () =>
    open(
      <GroupChecklistModal
        title="Ministérios"
        emptyText="Nenhum ministério cadastrado."
        searchPlaceholder="Buscar pelo Ministério…"
        groups={allMinistries.map((ministry) => ({ ...ministry, roles: ministryRoles(ministry.id) }))}
        selected={community.ministryIds}
        onSave={(ids) => saveCommunity(community.smallGroupIds, ids)}
        close={close}
      />,
    );

  const edit = (section: RecordSection) =>
    open(
      <EditSectionModal
        personId={id}
        record={record}
        section={section}
        optionalPhone={canLeavePhoneEmpty(info.origin)}
        flags={section.id === MEMBERSHIP_SECTION ? flags.map((mark) => mark.flag) : undefined}
        spouse={spouse}
        close={close}
      />,
    );

  const blockOf = (recordSection: RecordSection) => (
    <RecordPanelBlock
      key={recordSection.id}
      section={recordSection}
      record={record}
      councils={councils}
      onEdit={() => edit(recordSection)}
    />
  );

  return (
    <RecordContent>
      <HeroFrame>
        <HeroGrid>
          <HeroTitle>
            <PageHeader title={record.name} />
          </HeroTitle>
          <PhotoButton
            type="button"
            $empty={!photo}
            aria-label={photo ? 'Trocar foto' : 'Adicionar foto'}
            onClick={() =>
              open(<PhotoModal personId={id} photoUrl={photoUrl} photo={photo} spouse={spouse} close={close} />)
            }
          >
            {photo ? (
              <>
                <MemberPhoto url={photoUrl} size={MEMBER_PHOTO_SIZE} shape="square" interactive />
                <PhotoBadge>
                  <Camera size={14} aria-hidden="true" />
                </PhotoBadge>
              </>
            ) : (
              <>
                <ImagePlus size={24} aria-hidden="true" />
                Adicionar
              </>
            )}
          </PhotoButton>
          <HeroStatus>
            <TonePill $tone={MEMBERSHIP_STATUS_TONES[record.membershipStatus]}>
              {MEMBERSHIP_STATUS_LABELS[record.membershipStatus]}
            </TonePill>
            {isDirectSignup(info.origin) && <DirectSignupFlag />}
            {MEMBERSHIP && (
              <LinkButton icon={<Pencil size={14} />} onClick={() => edit(MEMBERSHIP)}>
                Alterar
              </LinkButton>
            )}
            <AccessRolePill personId={id} />
            <RegistrationConfirmation personId={id} confirmedAt={registrationConfirmedAt} />
          </HeroStatus>
          <HeroCards>
            <MemberFlagsCard flags={flags} />
            <InfoPanel>
              <InfoLine
                icon={UsersRound}
                label={smallGroups.length === 1 ? 'Pequeno Grupo' : 'Pequenos Grupos'}
                empty={smallGroups.length === 0}
                action={
                  <LinkButton icon={<Pencil size={14} />} onClick={editSmallGroups}>
                    Editar
                  </LinkButton>
                }
              >
                {smallGroups.length > 0 ? <GroupNames groups={smallGroupsWithRoles} /> : 'Não participa de um PG'}
              </InfoLine>
              <InfoLine
                icon={HeartHandshake}
                label={ministries.length === 1 ? 'Ministério' : 'Ministérios'}
                empty={ministries.length === 0}
                action={
                  <LinkButton icon={<Pencil size={14} />} onClick={editMinistries}>
                    Editar
                  </LinkButton>
                }
              >
                {ministries.length > 0 ? <GroupNames groups={ministriesWithRoles} /> : 'Não serve em um ministério'}
              </InfoLine>
            </InfoPanel>
          </HeroCards>
        </HeroGrid>
      </HeroFrame>

      <MembershipAlerts personId={id} onlyPending />

      <RecordColumns>
        <RecordColumn>
          <Panel aria-label="Cadastro">{CADASTRO.map(blockOf)}</Panel>
          {CHURCH && <Panel aria-label={CHURCH.title}>{blockOf(CHURCH)}</Panel>}
        </RecordColumn>
        <RecordColumn>
          {family && (
            <FamilyPanel
              family={family}
              onEdit={() => familyModal.open(<FamilyModal personId={id} family={family} close={familyModal.close} />)}
            />
          )}
          <MemberHistory personId={id} name={record.name} info={info} />
          <NotesPanel personId={id} notes={notes} />
        </RecordColumn>
      </RecordColumns>

      {modal}
      {familyModal.modal}
    </RecordContent>
  );
}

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

function RecordPanelBlock({ section, record, councils, onEdit }: IRecordPanelBlockProps) {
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
