// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { ConsolidationItem } from '../../../src/shared/domain/consolidation';
import { AnswerModal } from '../../../src/features/consolidation/pages/Queue/components/AnswerModal';
import { redirectConsolidation } from '../../../src/shared/repositories/consolidations';
import { UserRole } from '../../../src/shared/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/queries/reference', () => ({
  useSmallGroups: () => ({
    data: [
      { id: 'g1', name: 'Doris' },
      { id: 'g2', name: 'Marcos' },
      { id: 'g3', name: 'Paulo' },
    ],
  }),
  useMinistries: () => ({ data: [{ id: 'm1', name: 'Louvor' }, { id: 'm2', name: 'Recepção' }] }),
}));

vi.mock('../../../src/shared/repositories/consolidations', () => ({
  answerConsolidation: vi.fn(),
  redirectConsolidation: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('../../../src/shared/queries/consolidations', () => ({
  refreshConsolidations: vi.fn().mockResolvedValue([]),
  useLinkedGroupIds: () => ({ data: ['g1', 'g3'] }),
}));

const item: ConsolidationItem = {
  id: 'c1',
  personId: 'p1',
  personName: 'Ana Souza',
  kind: 'small_group',
  groupId: 'g1',
  groupName: 'Doris',
  startedAt: '2026-10-01T12:00:00Z',
  dueAt: '2026-12-01T12:00:00Z',
  overdue: false,
};

const openRedirect = async () => {
  renderScreen(<AnswerModal item={item} close={vi.fn()} />, { role: UserRole.GeneralAdmin });
  await userEvent.click(screen.getByRole('button', { name: 'Redirecionar' }));
};

describe('redirecting a person in consolidation', () => {
  it('lists only the groups of the same kind and disables the current one', async () => {
    await openRedirect();

    expect(screen.queryByRole('radio', { name: 'Louvor' })).not.toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Doris/ })).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Marcos' })).toBeEnabled();
  });

  it('hides the groups the person already belongs to', async () => {
    await openRedirect();

    expect(screen.queryByRole('radio', { name: 'Paulo' })).not.toBeInTheDocument();
  });

  it('only redirects after a group is chosen', async () => {
    await openRedirect();
    const confirm = screen.getByRole('button', { name: 'Redirecionar' });
    expect(confirm).toBeDisabled();

    await userEvent.click(screen.getByRole('radio', { name: 'Marcos' }));
    await userEvent.click(confirm);

    expect(redirectConsolidation).toHaveBeenCalledWith('c1', 'small_group', 'g2');
  });
});
