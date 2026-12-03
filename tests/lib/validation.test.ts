// Local
import { choice } from '../../src/lib/validation';

describe('choice', () => {
  const schema = choice(['yes', 'no'], 'Selecione uma opção');

  it('accepts one of the values', () => {
    expect(schema.safeParse('yes').success).toBe(true);
  });

  it('rejects empty or unknown values with the message', () => {
    for (const value of ['', 'maybe']) {
      const result = schema.safeParse(value);
      expect(result.success).toBe(false);
      expect(result.error?.issues[0].message).toBe('Selecione uma opção');
    }
  });
});
