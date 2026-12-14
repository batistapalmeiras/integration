// Local
import { choice, isEmail, optionalEmail } from '../../src/shared/lib/validation';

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

describe('isEmail', () => {
  it('accepts a valid address, ignoring surrounding spaces', () => {
    expect(isEmail(' ana@example.com ')).toBe(true);
  });

  it('rejects incomplete addresses', () => {
    expect(isEmail('ana@')).toBe(false);
    expect(isEmail('ana example.com')).toBe(false);
  });
});

describe('optionalEmail', () => {
  it('accepts an empty value or a valid address', () => {
    expect(optionalEmail.safeParse('').success).toBe(true);
    expect(optionalEmail.safeParse('ana@example.com').success).toBe(true);
  });

  it('rejects an invalid address', () => {
    expect(optionalEmail.safeParse('ana@').success).toBe(false);
  });
});
