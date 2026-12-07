// Local
import { updateSteps } from '../../../src/features/memberUpdate/model/steps';

describe('member update steps', () => {
  it('asks a confirmed member only for the profession', () => {
    expect(updateSteps(true)).toEqual(['profession']);
  });

  it('walks everyone else through personal data, contact and address', () => {
    expect(updateSteps(false)).toEqual(['personal', 'contact', 'address']);
  });
});
