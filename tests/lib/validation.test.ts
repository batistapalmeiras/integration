// Local
import { choice } from '../../src/lib/validation';

describe('choice', () => {
  const schema = choice(['yes', 'no'], 'Selecione uma opção');

  it('aceita um dos valores', () => {
    expect(schema.safeParse('yes').success).toBe(true);
  });

  it('recusa valor vazio ou fora da lista com a mensagem', () => {
    for (const value of ['', 'maybe']) {
      const result = schema.safeParse(value);
      expect(result.success).toBe(false);
      expect(result.error?.issues[0].message).toBe('Selecione uma opção');
    }
  });
});
