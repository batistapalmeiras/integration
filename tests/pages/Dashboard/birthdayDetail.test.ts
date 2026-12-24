// Local
import { birthdayDetail } from '../../../src/features/dashboard/model/birthdays';

describe('birthdayDetail', () => {
  it('uses next year for a January birthday seen in the last week of December', () => {
    const lia = { personId: 'Lia', name: 'Lia', birthDate: '1990-01-02', phone: null };
    expect(birthdayDetail(lia, '2026-12-31')).toBe('Sábado · completa 37 anos');
  });
});
