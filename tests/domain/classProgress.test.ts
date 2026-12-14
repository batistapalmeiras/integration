// Local
import { classProgressStatus } from '../../src/shared/domain/classProgress';

const lessonDates = ['2026-11-15', '2026-11-22', '2026-11-29', '2026-12-06'];

const progress = (overrides: Partial<Parameters<typeof classProgressStatus>[0]>) =>
  classProgressStatus({
    status: 'integration',
    attendedCount: 4,
    lessonDates,
    formFilled: false,
    attendedLastLesson: false,
    today: '2026-12-07',
    hour: 10,
    ...overrides,
  });

describe('class progress status', () => {
  it('waits for the makeup after the last lesson day, when a lesson is missing', () => {
    expect(progress({ attendedCount: 3, formFilled: true })).toBe('awaiting_makeup');
  });

  it('waits for the makeup on the last lesson day once the person was marked present in it', () => {
    expect(progress({ attendedCount: 3, today: '2026-12-06' })).toBeNull();
    expect(progress({ attendedCount: 3, formFilled: true, today: '2026-12-06' })).toBe('form_filled');
    expect(progress({ attendedCount: 3, today: '2026-12-06', attendedLastLesson: true })).toBe('awaiting_makeup');
  });

  it('waits for the makeup on the last lesson day from 19h on, whoever was marked', () => {
    expect(progress({ attendedCount: 3, today: '2026-12-06', hour: 18 })).toBeNull();
    expect(progress({ attendedCount: 3, today: '2026-12-06', hour: 19 })).toBe('awaiting_makeup');
  });

  it('waits for the form when every lesson was attended and the form is missing', () => {
    expect(progress({ attendedCount: 4, formFilled: false })).toBe('awaiting_form');
  });

  it('shows the form as filled while the class is still going', () => {
    expect(progress({ attendedCount: 2, formFilled: true, today: '2026-11-29' })).toBe('form_filled');
  });

  it('falls back to the regular status while the class is going and nothing was filled', () => {
    expect(progress({ attendedCount: 2, today: '2026-11-29' })).toBeNull();
  });

  it('ignores people who are not in the integration stage or have no lessons', () => {
    expect(progress({ status: 'membership_pending' })).toBeNull();
    expect(progress({ lessonDates: [] })).toBeNull();
  });
});
