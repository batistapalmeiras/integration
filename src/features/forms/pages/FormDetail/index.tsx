// React
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// Libs
import { Button, Empty, IconButton, StatCard, StatLabel, StatsGrid, StatValue, Tab, TabBadge, TabBar, theme, useMediaQuery, useModal } from 'bp-kit';
import { Link2, Pencil, Trash2 } from 'lucide-react';
// Components
import { PageHeader } from '../../../../shared/components/PageHeader';
// Local
import { formatDate, todayKey } from '../../../../shared/domain/dates';
import { AppRoute, formPath } from '../../../../routes/paths';
import { ConfirmDialog } from '../../../../shared/components/ConfirmDialog';
import { FormStatusPill } from '../../components/FormStatusPill';
import { confirmedResponses, responsesOf, sumSeats, waitlistResponses } from '../../model/responses';
import { formStatus, hasLimit, typeOf } from '../../model/forms';
import { isChoiceField } from '../../model/fields';
import { useCopyLink } from '../../hooks/useCopyLink';
import { useStore } from '../../hooks/useStore';
import { KindTag } from '../../styles/index';
import { FormResponse } from '../../model/types';
import { DetailActions, DetailBody, DetailMain, DetailSummary, HeaderTags } from './styles/index';
import { SummaryPanel } from './components/SummaryPanel';
import { ResponsesTable } from './components/ResponsesTable';
import { ResponseDetails } from './components/ResponseDetails';

type TabKey = 'responses' | 'waitlist' | 'summary';

export function FormDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { types, forms, responses: allResponses, removeResponse, removeForm } = useStore();
  const { copyLink, toast } = useCopyLink();
  const { open, close, modal } = useModal('drawer');
  const wide = useMediaQuery(theme.media.aboveTablet);
  const [tab, setTab] = useState<TabKey>('responses');

  const form = forms.find((item) => item.slug === slug);

  if (!form) {
    return (
      <div>
        <PageHeader title="Formulário" back />
        <Empty title="Formulário não encontrado" description="Ele pode ter sido excluído." />
      </div>
    );
  }

  const responses = responsesOf(allResponses, form.id);
  const confirmed = confirmedResponses(responses);
  const waiting = waitlistResponses(responses);
  const seats = sumSeats(confirmed);
  const waitingSeats = sumSeats(waiting);
  const status = formStatus(form, todayKey());
  const hasWaitlist = hasLimit(form);
  const hasSummary = form.fields.some(isChoiceField);
  const summaryTab = hasSummary && !wide;
  const unavailable = (tab === 'waitlist' && !hasWaitlist) || (tab === 'summary' && !summaryTab);
  const activeTab = unavailable ? 'responses' : tab;

  const confirmRemoval = (response: FormResponse) =>
    open(
      <ConfirmDialog
        title="Remover esta resposta?"
        message={`A resposta de ${response.person.name} será apagada e a vaga volta para o formulário.`}
        confirmLabel="Remover resposta"
        onConfirm={() => {
          close();
          removeResponse(response.id);
        }}
        onClose={close}
      />,
    );

  const openResponse = (response: FormResponse) =>
    open(
      <ResponseDetails
        form={form}
        response={response}
        onRemove={() => confirmRemoval(response)}
        onClose={close}
      />,
    );

  const confirmDeletion = () =>
    open(
      <ConfirmDialog
        title="Excluir formulário?"
        message="O link deixa de funcionar e todas as respostas são apagadas. Essa ação não pode ser desfeita."
        confirmLabel="Excluir formulário"
        onConfirm={() => {
          close();
          removeForm(form.id);
          navigate(AppRoute.Forms, { replace: true });
        }}
        onClose={close}
      />,
    );

  return (
    <div>
      <PageHeader
        title={form.title}
        subtitle={
          <HeaderTags>
            <FormStatusPill status={status} />
            <KindTag>{typeOf(types, form.typeId)?.name}</KindTag>
          </HeaderTags>
        }
        back
        stackAction
        action={
          <DetailActions>
            <Button type="button" variant="secondary" onClick={() => copyLink(form)}>
              <Link2 size={16} />
              Copiar link
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate(formPath(form.slug, 'editar'))}>
              <Pencil size={16} />
              Editar
            </Button>
            <IconButton
              icon={<Trash2 size={16} />}
              iconPosition="center"
              variant="secondary"
              title="Excluir formulário"
              aria-label="Excluir formulário"
              onClick={confirmDeletion}
            />
          </DetailActions>
        }
      />

      <DetailSummary>
        <StatsGrid $columns={1}>
          {hasWaitlist ? (
            <StatCard $tone={waitingSeats > 0 ? 'warning' : undefined}>
              <StatLabel>Lista de espera</StatLabel>
              <StatValue $tone={waitingSeats > 0 ? 'warning' : undefined}>{waitingSeats}</StatValue>
            </StatCard>
          ) : (
            <StatCard>
              <StatLabel>Fim das respostas</StatLabel>
              <StatValue>{formatDate(form.endDate)}</StatValue>
            </StatCard>
          )}
        </StatsGrid>
      </DetailSummary>

      <DetailBody $withSummary={hasSummary}>
        <DetailMain>
          <TabBar>
            <Tab $active={activeTab === 'responses'} onClick={() => setTab('responses')}>
              Respostas
              <TabBadge>{seats}</TabBadge>
            </Tab>
            {hasWaitlist && (
              <Tab $active={activeTab === 'waitlist'} onClick={() => setTab('waitlist')}>
                Lista de espera
                {waitingSeats > 0 && <TabBadge>{waitingSeats}</TabBadge>}
              </Tab>
            )}
            {summaryTab && (
              <Tab $active={activeTab === 'summary'} onClick={() => setTab('summary')}>
                Resumo
              </Tab>
            )}
          </TabBar>

          {activeTab === 'responses' && (
            <ResponsesTable
              offerings={form.offerings}
              responses={confirmed}
              emptyTitle="Ainda sem respostas"
              emptyDescription="Copie o link e envie no grupo de transmissão."
              onOpen={openResponse}
            />
          )}
          {activeTab === 'waitlist' && (
            <ResponsesTable
              offerings={form.offerings}
              responses={waiting}
              emptyTitle="Ninguém na espera"
              emptyDescription="Quando as vagas acabarem, as próximas inscrições entram aqui, em ordem de chegada."
              onOpen={openResponse}
              waitlist
            />
          )}
          {activeTab === 'summary' && <SummaryPanel form={form} responses={responses} />}
        </DetailMain>
        {wide && <SummaryPanel form={form} responses={responses} titled />}
      </DetailBody>

      {modal}
      {toast}
    </div>
  );
}
