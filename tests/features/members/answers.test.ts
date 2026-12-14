// Local
import { isFromIntegration } from '../../../src/shared/domain/origin';
import { hasAnswers } from '../../../src/features/members/model/answers';

describe('member answers', () => {
  it('counts only who really went through the integration', () => {
    expect(isFromIntegration('integration')).toBe(true);
    expect(isFromIntegration('imported')).toBe(false);
    expect(isFromIntegration('membership_signup')).toBe(false);
    expect(isFromIntegration(undefined)).toBe(false);
  });

  it('has answers only when at least one entry was answered', () => {
    const entry = { label: 'A', value: 'Sem resposta', answered: false, wide: false };

    expect(hasAnswers([entry])).toBe(false);
    expect(hasAnswers([entry, { ...entry, label: 'B', value: 'x', answered: true }])).toBe(true);
  });
});
