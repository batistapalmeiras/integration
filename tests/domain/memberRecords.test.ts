// Local
import { canLeavePhoneEmpty, genderOrNull } from '../../src/shared/domain/memberRecords';

describe('canLeavePhoneEmpty', () => {
  it('lets only people from the membership signup go without a phone', () => {
    expect(canLeavePhoneEmpty('membership_signup')).toBe(true);
    expect(canLeavePhoneEmpty('integration')).toBe(false);
    expect(canLeavePhoneEmpty('imported')).toBe(false);
    expect(canLeavePhoneEmpty(undefined)).toBe(false);
  });
});

describe('genderOrNull', () => {
  it('keeps the known genders', () => {
    expect(genderOrNull('male')).toBe('male');
    expect(genderOrNull('female')).toBe('female');
  });

  it('treats anything else as unknown instead of failing', () => {
    expect(genderOrNull(null)).toBeNull();
    expect(genderOrNull('')).toBeNull();
    expect(genderOrNull('other')).toBeNull();
  });
});
