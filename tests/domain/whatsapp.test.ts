// Local
import { initialContactMessage } from '../../src/domain/whatsapp';

describe('initialContactMessage', () => {
  it('greets the visitor and signs with the first name of each', () => {
    expect(initialContactMessage('Felipe da Silva', 'Ismael Inacio de Aredês')).toBe(
      'Olá, Felipe! Tudo bem? Sou Ismael e tenho um convite especial para você:',
    );
  });
});
