// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { MakeupAttendancePage } from '../../../src/features/makeupAttendance';
import { MakeupLessons } from '../../../src/shared/domain/publicClasses';
import { renderScreen } from '../../support/render';

const { checkMakeupPhone, confirmMakeupLesson } = vi.hoisted(() => ({
  checkMakeupPhone: vi.fn(),
  confirmMakeupLesson: vi.fn(),
}));

vi.mock('../../../src/shared/repositories/publicForms', () => ({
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

  it('goes straight to the introduction after identifying by phone', async () => {
    checkMakeupPhone.mockResolvedValue(lessons([2, 3]));
    await identify();

    expect(await screen.findByTitle('Introdução')).toBeInTheDocument();
    expect(checkMakeupPhone).toHaveBeenCalledWith(expect.stringMatching(/31\D*99999\D*0000/));
  });

  it('shows every missing lesson in one flow and confirms them all with the typed phone', async () => {
    checkMakeupPhone.mockResolvedValue(lessons([2, 3]));
    confirmMakeupLesson.mockResolvedValue(undefined);
    const user = await identify();

    expect(await screen.findByTitle('Introdução')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByTitle('Aula 2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByTitle('Aula 3')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByTitle('Orientações finais')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByText('Declaro que assisti as Aulas 2 e 3 até o final.')).toBeInTheDocument();
    await user.click(screen.getByRole('checkbox'));
    await user.type(screen.getByRole('textbox'), 'Gostei');
    await user.click(screen.getByRole('button', { name: 'Confirmar presença' }));

    expect(await screen.findByText(/Presença confirmada nas Aulas 2 e 3/)).toBeInTheDocument();
    expect(confirmMakeupLesson).toHaveBeenNthCalledWith(1, expect.stringMatching(/31\D*99999\D*0000/), 2, null);
    expect(confirmMakeupLesson).toHaveBeenNthCalledWith(2, expect.stringMatching(/31\D*99999\D*0000/), 3, 'Gostei');
  });

  it('goes back one step at a time before the confirmation', async () => {
    checkMakeupPhone.mockResolvedValue(lessons([3]));
    const user = await identify();

    expect(await screen.findByTitle('Introdução')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próximo' }));
    expect(screen.getByTitle('Aula 3')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Voltar' }));
    expect(screen.getByTitle('Introdução')).toBeInTheDocument();
  });

  it('offers the membership form when nothing is left to make up', async () => {
    checkMakeupPhone.mockResolvedValue(lessons([]));
    await identify();

    expect(await screen.findByText(/você não tem nenhuma aula para repor/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Preencher Ficha de Interesse' })).toBeInTheDocument();
  });

  it('shows the reason when the makeup is not available yet', async () => {
    checkMakeupPhone.mockRejectedValue(new Error('A reposição fica disponível a partir do dia da última aula da turma (11/10/2026).'));
    await identify();

    expect(await screen.findByText(/\(11\/10\/2026\)/)).toBeInTheDocument();
  });
});
