// React
import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
// Libs
import { Button, LinkButton, Skeleton, Tab } from 'bp-kit';
import { Check, UserRound } from 'lucide-react';
// Components
import { Callout, CalloutContent } from '../../../../shared/components/Callout';
import { DirectSignupFlag } from '../../../../shared/components/DirectSignupFlag';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { PersonPhoto } from '../../../../shared/components/PersonPhoto';
// Local
import { VisitorNotFound } from '../../components/VisitorNotFound';
import { useRole } from '../../../access';
import { AppRoute, confirmMemberPath } from '../../../../routes/paths';
import { isDirectSignup } from '../../../../shared/domain/origin';
import { UserRole } from '../../../../shared/types/enums';
import { DETAIL_TAB_LABELS } from '../../model/constants';
import { DetailTab } from '../../model/types';
import { useDetailTabs } from '../../hooks/useDetailTabs';
import { useProfile } from '../../hooks/useProfile';
import { usePersonRecords } from '../../../../shared/queries/person';
import { DetailContent, Section, SectionDivider, Sections } from '../../../../shared/components/FormLayout';
import { PanelTitle } from '../../../../shared/components/Panel';
import { EntryList } from '../../components/EntryList';
import { integrationEntries, makeupEntries, membershipSections } from '../../model/sensitive';
import { FlagRow, InfoTabBar, SectionStack } from './styles';

const isDetailTab = (value: string | null): value is DetailTab => !!value && value in DETAIL_TAB_LABELS;

export function VisitorInfoPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const role = useRole();
  const { person, loading, error, profile } = useProfile(id ?? '');
  const { tabs, canSeeAnswers, makeups } = useDetailTabs(person);

  const [searchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const [tab, setTab] = useState<DetailTab | null>(isDetailTab(requestedTab) ? requestedTab : null);
  const fromMembershipQueue = searchParams.get('from') === 'membership';

  const records = usePersonRecords(id ?? '', canSeeAnswers && tabs.length > 0).data;
  const sensitive = records?.sensitive ?? null;
  const memberProfile = records?.memberProfile ?? null;

  if (loading) return <Skeleton $h="240px" />;
  if (error || !person) return <VisitorNotFound error={error} />;

  const current = tab && tabs.includes(tab) ? tab : tabs[0];

  const showConfirmMember =
    fromMembershipQueue && role === UserRole.GeneralAdmin && person.status === 'membership_pending';

  const openConfirmMember = () => navigate(confirmMemberPath(person.id));

  return (
    <DetailContent>
      <PageHeader
        title="Detalhes"
        subtitle={person.name}
        back
        actionAlign="end"
        action={
          fromMembershipQueue &&
          !isDirectSignup(person.origin) && (
            <span>
              <LinkButton icon={<UserRound size={16} />} onClick={() => navigate(`${AppRoute.Visitors}/${person.id}`)}>
                Ver perfil
              </LinkButton>
            </span>
          )
        }
      />

      <PersonPhoto personId={person.id} size={96} />

      {isDirectSignup(person.origin) && (
        <FlagRow>
          <DirectSignupFlag />
        </FlagRow>
      )}

      {showConfirmMember && (
        <Callout>
          <CalloutContent>
            <span>Aguardando sua confirmação como membro.</span>
            <Button variant="primary" onClick={openConfirmMember}>
              <Check size={16} />
              Confirmar como membro
            </Button>
          </CalloutContent>
        </Callout>
      )}

      {tabs.length > 1 && (
        <InfoTabBar>
          {tabs.map((item) => (
            <Tab key={item} $active={current === item} onClick={() => setTab(item)}>
              {DETAIL_TAB_LABELS[item]}
            </Tab>
          ))}
        </InfoTabBar>
      )}

      {current === 'integration' && <EntryList entries={integrationEntries(sensitive)} />}

      {current === 'membership' && (
        <Sections>
          {membershipSections(person, sensitive, memberProfile, profile.smallGroupNames).map((section) => (
            <Section key={section.title} aria-label={section.title}>
              <PanelTitle>{section.title}</PanelTitle>
              <EntryList entries={section.entries} />
            </Section>
          ))}
        </Sections>
      )}

      {current === 'makeup' && (
        <SectionStack>
          {makeups.map((makeup, index) =>
            index === 0 ? (
              <EntryList key={makeup.lessonNumber} entries={makeupEntries(makeup)} />
            ) : (
              <SectionDivider key={makeup.lessonNumber}>
                <EntryList entries={makeupEntries(makeup)} />
              </SectionDivider>
            ),
          )}
        </SectionStack>
      )}
    </DetailContent>
  );
}
