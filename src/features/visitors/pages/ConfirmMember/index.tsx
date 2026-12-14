// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
// Libs
import { Button, Empty, Form, InfoBox, Select, Skeleton, useModal, useToast } from 'bp-kit';
import { Check, Plus } from 'lucide-react';
// Components
import { EndActions, FieldGrid, Section, SectionDivider, Sections } from '../../../../shared/components/FormLayout';
import { MembershipAlerts } from '../../../../shared/components/MembershipAlerts';
import { Columns, WideContent } from '../../../../shared/components/PageColumns';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { PersonPhoto } from '../../../../shared/components/PersonPhoto';
import { PanelTitle } from '../../../../shared/components/Panel';
// Local
import { Council, COUNCIL_APPROVAL_LABEL } from '../../../../shared/domain/councils';
import { formatDate } from '../../../../shared/domain/dates';
import { communityDeclines } from '../../../../shared/domain/membership';
import { PersonSensitive } from '../../../../shared/domain/personSensitive';
import { CouncilModal } from '../../../councils';
import { FamilyFields, FamilyFormValues, familyFormValues, saveFamily } from '../../../family';
import { MemberConfirmation } from '../../services/confirmMember';
import { Person } from '../../model/types';
import { useActions } from '../../hooks/useActions';
import { useProfile } from '../../hooks/useProfile';
import { errorMessage } from '../../../../shared/lib/queryCache';
import { useCouncils } from '../../../../shared/queries/councils';
import { useFamily, usePersonSensitive } from '../../../../shared/queries/person';
import { useMinistries, useSmallGroups } from '../../../../shared/queries/reference';
import { Relative } from '../../../../shared/domain/family';
import { AppRoute } from '../../../../routes/paths';
import { EntryList } from '../../components/EntryList';
import { membershipCommunityEntries } from '../../model/sensitive';
import { CommunityFormValues, communitySchema } from '../../model/schemas';
import { CommunityFields } from './components/CommunityFields';
import { Actions, Answers, CommunityGrid } from './styles';

export function ConfirmMemberPage() {
  const { id = '' } = useParams<{ id: string }>();
  const visitorProfile = useProfile(id);
  const { person, profile, loading, error } = visitorProfile;
  const { confirmMember } = useActions(visitorProfile);
  const family = useFamily(id);
  const sensitive = usePersonSensitive(id);
  const councils = useCouncils();

  const loadError =
    error ?? family.error ?? sensitive.error ?? councils.error;

  if (loadError) return <Empty title="Não foi possível carregar" description={loadError} />;

  if (loading || !person || !family.data || sensitive.data === undefined || !councils.data) {
    return <Skeleton $h="320px" />;
  }

  if (person.status !== 'membership_pending') {
    return <Empty title="Nada para confirmar" description={`${person.name} não está aguardando confirmação.`} />;
  }

  return (
    <ConfirmMemberForm
      person={person}
      smallGroupIds={profile.smallGroupIds}
      family={family.data}
      sensitive={sensitive.data}
      councils={councils.data}
      confirmMember={confirmMember}
    />
  );
}

interface IConfirmMemberFormProps {
  person: Person;
  smallGroupIds: string[];
  family: Relative[];
  sensitive: PersonSensitive | null;
  councils: Council[];
  confirmMember: (confirmation: MemberConfirmation) => Promise<void>;
}

function ConfirmMemberForm({ person, smallGroupIds, family, sensitive, councils, confirmMember }: IConfirmMemberFormProps) {
  const navigate = useNavigate();
  const { show: showToast, toast } = useToast();
  const { open, close, modal } = useModal('drawer');
  const smallGroups = useSmallGroups().data ?? [];
  const ministries = useMinistries().data ?? [];

  const community = useForm<CommunityFormValues>({
    resolver: zodResolver(communitySchema),
    values: { smallGroupIds, ministryIds: [] },
  });

  const familyForm = useForm<FamilyFormValues>({ defaultValues: familyFormValues(family) });
  const familyChanged = familyForm.formState.isDirty;
  const councilForm = useForm<{ councilId: string }>({ defaultValues: { councilId: '' } });
  const councilId = useWatch({ control: councilForm.control, name: 'councilId' });
  const hasCouncil = councils.length > 0;

  const submit = community.handleSubmit(async (values) => {
    try {
      if (familyChanged) await saveFamily(person.id, familyForm.getValues());

      await confirmMember({
        councilId: councilId || null,
        smallGroupIds: values.smallGroupIds,
        ministryIds: values.ministryIds,
      });

      navigate(AppRoute.Membership);
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível confirmar.');
    }
  });

  return (
    <WideContent>
      <PageHeader title="Confirmar membro" subtitle={person.name} back />

      <PersonPhoto personId={person.id} size={96} />

      <Columns>
        <Answers>
          <Section aria-label="Respostas da ficha">
            <PanelTitle>Respostas da ficha</PanelTitle>
            <EntryList entries={membershipCommunityEntries(sensitive)} />
          </Section>
          <MembershipAlerts personId={person.id} boxed />
        </Answers>

        <Form onSubmit={submit}>
          <Sections>
            <Section aria-label="Conselho Administrativo">
              <PanelTitle>Conselho Administrativo</PanelTitle>
              {hasCouncil ? (
                <Select label={COUNCIL_APPROVAL_LABEL} control={councilForm.control} name="councilId">
                  <option value="">Nenhum por enquanto</option>
                  {councils.map((council) => (
                    <option key={council.id} value={council.id}>
                      {formatDate(council.meetingDate)}
                    </option>
                  ))}
                </Select>
              ) : (
                <>
                  <InfoBox>Nenhum Conselho Administrativo criado ainda.</InfoBox>
                  <EndActions>
                    <Button type="button" variant="secondary" onClick={() => open(<CouncilModal close={close} />)}>
                      <Plus size={16} />
                      Conselho
                    </Button>
                  </EndActions>
                </>
              )}
            </Section>

            <SectionDivider>
              <Section aria-label="Comunidade">
                <PanelTitle>Comunidade</PanelTitle>
                <CommunityGrid>
                  <CommunityFields
                    control={community.control}
                    declines={communityDeclines(sensitive)}
                    smallGroups={smallGroups}
                    ministries={ministries}
                  />
                </CommunityGrid>
              </Section>
            </SectionDivider>

            <SectionDivider>
              <Section aria-label="Família">
                <PanelTitle>Família</PanelTitle>
                <FieldGrid>
                  <FamilyFields personId={person.id} family={family} control={familyForm.control} />
                </FieldGrid>
              </Section>
            </SectionDivider>

            <Actions>
              <Button
                type="submit"
                variant="primary"
                fullWidth loading={community.formState.isSubmitting} loadingText="Confirmando..."
              >
                <Check size={16} />
                Confirmar como membro
              </Button>
            </Actions>
          </Sections>
        </Form>
      </Columns>
      {modal}
      {toast}
    </WideContent>
  );
}
