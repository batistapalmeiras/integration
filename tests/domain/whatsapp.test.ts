// Local
import { initialContactMessage, makeupLessonMessage } from '../../src/shared/domain/whatsapp';

describe('initialContactMessage', () => {
  it('greets the visitor and signs with the first name of each', () => {
    expect(initialContactMessage('Felipe da Silva', 'Ismael Inacio de Aredês')).toBe(
      'Olá, Felipe! Tudo bem? Sou Ismael e tenho um convite especial para você:',
    );
  });
});

describe('makeupLessonMessage', () => {
  it('names the single missed lesson and sends the same makeup page for everyone', () => {
    const message = makeupLessonMessage('Felipe da Silva', [3]);

    expect(message).toContain('Olá, Felipe!');
    expect(message).toContain('não pôde participar da Aula 3 da Classe de Integração da nossa igreja');
    expect(message).toContain(`${window.location.origin}/turmas/reposicao\n`);
  });

  it('lists every missed lesson', () => {
    expect(makeupLessonMessage('Ana', [1, 2, 4])).toContain('das Aulas 1, 2 e 4 da Classe de Integração');
  });

  it('does not depend on the person beyond the greeting', () => {
    const link = (message: string) => message.split('\n').find((line) => line.startsWith('http'));

    expect(link(makeupLessonMessage('Ana', [2]))).toBe(link(makeupLessonMessage('Bruno', [2])));
  });
});
