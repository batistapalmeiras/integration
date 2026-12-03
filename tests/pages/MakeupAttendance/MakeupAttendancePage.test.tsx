// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { MakeupAttendancePage } from '../../../src/pages/MakeupAttendance';
import { MakeupLessons } from '../../../src/repositories/publicForms';
import { renderScreen } from '../../support/render';

const { checkMakeupPhone, confirmMakeupLesson } = vi.hoisted(() => ({
  checkMakeupPhone: vi.fn(),
  confirmMakeupLesson: vi.fn(),
}));

vi.mock('../../../src/repositories/publicForms', () => ({
  checkMakeupPhone,
  confirmMakeupLesson,
  listTeamContacts: vi.fn().mockResolvedValue([]),
}));

const lessons = (lessonNumbers: number[]): MakeupLessons => ({
  personName: 'Ozenildo Rocha',
  cohortName: 'Turma 20/09/2026',
  lessonNumbers,
});

async function identify() {
  const user = userEvent.setup();
  renderScreen(<MakeupAttendancePage />);
  await user.type(screen.getByPlaceholderText('(11) 99999-9999'), '31999990000');
  await user.click(screen.getByRole('button', { name: 'Continuar' }));
  return user;
}

describe('makeup attendance page', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    checkMakeupPhone.mockReset();
    confirmMakeupLesson.mockReset();
  });

  it('lists the lessons the person still has to make up after identifying by phone', async () => {
    checkMakeupPhone.mockResolvedValue(lessons([2, 3]));
    await identify();

    expect(await screen.findByText(/Olá, Ozenildo!/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Aula 2' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Aula 3' })).toBeInTheDocument();
    expect(checkMakeupPhone).toHaveBeenCalledWith(expect.stringMatching(/31\D*99999\D*0000/));
  });

  it('confirms the chosen lesson with the typed phone and leaves only the remaining ones', async () => {
    checkMakeupPhone.mockResolvedValue(lessons([2, 3]));
    confirmMakeupLesson.mockResolvedValue(undefined);
    const user = await identify();

    await user.click(await screen.findByRole('button', { name: 'Aula 3' }));
    await user.click(screen.getByRole('button', { name: 'Próximo' }));
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Confirmar presença' }));

    expect(await screen.findByText(/Presença confirmada na Aula 3/)).toBeInTheDocument();
    expect(confirmMakeupLesson).toHaveBeenCalledWith(expect.stringMatching(/31\D*99999\D*0000/), 3, null);
    expect(screen.getByRole('button', { name: 'Aula 2' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Aula 3' })).not.toBeInTheDocument();
  });

  it('offers the membership form when nothing is left to make up', async () => {
    checkMakeupPhone.mockResolvedValue(lessons([]));
    await identify();

    expect(await screen.findByText(/você não tem nenhuma aula para repor/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Preencher Ficha de Interesse' })).toBeInTheDocument();
  });

  it('shows the reason when the makeup is not available yet', async () => {
    checkMakeupPhone.mockRejectedValue(new Error('A reposição fica disponível depois da última aula da turma (11/10/2026).'));
    await identify();

    expect(await screen.findByText(/\(11\/10\/2026\)/)).toBeInTheDocument();
  });
});
