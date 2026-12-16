// React
import { useState } from 'react';
// Libs
import { Button, ModalActions, ModalTitle, Typography, useToast } from 'bp-kit';
import { ArrowRightLeft, Check, UserMinus } from 'lucide-react';
// Components
import { ConfirmDialog } from '../../../../../shared/components/ConfirmDialog';
// Local
import { CONSOLIDATION_KIND_LABELS, ConsolidationAnswer, ConsolidationItem } from '../../../../../shared/domain/consolidation';
import { formatTimestampDate } from '../../../../../shared/domain/dates';
import { errorMessage } from '../../../../../shared/lib/queryCache';
import { CurrentTag, TargetList, TargetOption } from '../styles/AnswerModal';
import { useLinkedGroupIds } from '../../../../../shared/queries/consolidations';
import { useMinistries, useSmallGroups } from '../../../../../shared/queries/reference';
import { useAnswerActions } from '../../../hooks/useAnswerActions';

type Step = 'choose' | 'redirect' | 'remove';

interface IAnswerModalProps {
  item: ConsolidationItem;
  close: () => void;
}

export function AnswerModal({ item, close }: IAnswerModalProps) {
  const { show: showToast, toast } = useToast();
  const [step, setStep] = useState<Step>('choose');
  const [busy, setBusy] = useState(false);
  const actions = useAnswerActions(item);
  const smallGroups = useSmallGroups().data ?? [];
  const ministries = useMinistries().data ?? [];
  const [targetId, setTargetId] = useState('');
  const groupLabel = `${CONSOLIDATION_KIND_LABELS[item.kind]} ${item.groupName}`;

  const run = async (action: () => Promise<void>, failure: string) => {
    setBusy(true);

    try {
      await action();
      close();
    } catch (e) {
      setBusy(false);
      showToast(errorMessage(e) ?? failure);
    }
  };

  const answer = (value: ConsolidationAnswer) =>
    run(() => actions.answer(value), 'Não foi possível registrar a resposta.');

  const redirect = () =>
    run(() => actions.redirect(targetId), 'Não foi possível redirecionar a pessoa.');

  const linkedIds = useLinkedGroupIds(item.personId, item.kind, step === 'redirect').data ?? [];

  const targets = (item.kind === 'small_group' ? smallGroups : ministries).filter(
    (group) => group.id === item.groupId || !linkedIds.includes(group.id),
  );

  if (step === 'remove') {
    return (
      <>
        <ConfirmDialog
          title="Não se consolidou?"
          message={`${item.personName} sai do ${groupLabel} e a consolidação vai para o histórico. Para voltar ao grupo, é preciso adicioná-la de novo.`}
          confirmLabel="Remover do grupo"
          icon={<UserMinus size={16} />}
          loading={busy}
          loadingText="Removendo..."
          onConfirm={() => answer('not_consolidated')}
          onClose={close}
          onBack={() => setStep('choose')}
        />
        {toast}
      </>
    );
  }

  if (step === 'redirect') {
    return (
      <>
        <ModalTitle onClose={close}>Redirecionar {item.personName}</ModalTitle>
        <TargetList role="radiogroup" aria-label={CONSOLIDATION_KIND_LABELS[item.kind]}>
          {targets.map((group) => {
            const current = group.id === item.groupId;
            return (
              <TargetOption
                key={group.id}
                type="button"
                role="radio"
                aria-checked={targetId === group.id}
                disabled={current || busy}
                onClick={() => setTargetId(group.id)}
              >
                {group.name}
                {current && <CurrentTag>Atual</CurrentTag>}
                {targetId === group.id && <Check size={16} aria-hidden="true" />}
              </TargetOption>
            );
          })}
        </TargetList>
        <ModalActions>
          <Button
            type="button"
            variant="primary"
            loading={busy}
            loadingText="Redirecionando..."
            disabled={!targetId}
            onClick={redirect}
          >
            <ArrowRightLeft size={16} />
            Redirecionar
          </Button>
          <Button type="button" variant="secondary" disabled={busy} onClick={() => setStep('choose')}>
            Voltar
          </Button>
        </ModalActions>
        {toast}
      </>
    );
  }

  return (
    <>
      <ModalTitle onClose={close}>Responder consolidação</ModalTitle>
      <Typography type="p">
        {item.personName} entrou no {groupLabel} em {formatTimestampDate(item.startedAt)}. O prazo{' '}
        {item.overdue ? 'venceu' : 'vence'} em {formatTimestampDate(item.dueAt)}.
      </Typography>
      <ModalActions>
        <Button type="button" variant="primary" loading={busy} onClick={() => answer('consolidated')}>
          <Check size={16} />
          Consolidou
        </Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={() => setStep('redirect')}>
          <ArrowRightLeft size={16} />
          Redirecionar
        </Button>
        <Button type="button" variant="danger" disabled={busy} onClick={() => setStep('remove')}>
          <UserMinus size={16} />
          Não se consolidou
        </Button>
      </ModalActions>
      {toast}
    </>
  );
}
