// Libs
import { screen } from '@testing-library/react';
// Local
import { ConfirmationStep } from '../../../../src/features/membershipForm/pages/MembershipInterest/components/ConfirmationStep';
import { saveVisitorIdentity } from '../../../../src/shared/lib/visitorIdentity';
import { renderScreen } from '../../../support/render';

const { checkMakeupPhone } = vi.hoisted(() => ({ checkMakeupPhone: vi.fn() }));

vi.mock('../../../../src/shared/repositories/publicForms', () => ({ checkMakeupPhone }));

describe('membership confirmation step', () => {
  beforeEach(() => {
    localStorage.clear();
    checkMakeupPhone.mockReset();
    saveVisitorIdentity({ phone: '31999990000', name: 'Ozenildo Rocha' });
  });

  it('lists the missing lessons with a link to the makeup when the person lacks lessons', async () => {
    checkMakeupPhone.mockResolvedValue({ personName: 'Ozenildo Rocha', cohortName: 'Turma', lessonNumbers: [2, 3] });
    renderScreen(<ConfirmationStep eligibility={{ lessonsAttended: 2, lessonsTotal: 4 }} />);

    expect(await screen.findByText('Aulas 2 e 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Fazer a reposição agora' })).toBeInTheDocument();
    expect(checkMakeupPhone).toHaveBeenCalledWith('31999990000');
  });

  it('explains when the makeup is not available yet instead of offering the link', async () => {
    checkMakeupPhone.mockRejectedValue(new Error('A reposição fica disponível a partir do dia da última aula da turma (11/10/2026).'));
    renderScreen(<ConfirmationStep eligibility={{ lessonsAttended: 3, lessonsTotal: 4 }} />);

    expect(await screen.findByText(/\(11\/10\/2026\)/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Fazer a reposição agora' })).not.toBeInTheDocument();
  });

  it('does not look for makeups when every lesson was attended', () => {
    renderScreen(<ConfirmationStep eligibility={{ lessonsAttended: 4, lessonsTotal: 4 }} />);

    expect(checkMakeupPhone).not.toHaveBeenCalled();
  });
});
