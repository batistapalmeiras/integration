// Local
import { hasRowActions } from '../../../../src/features/coffee/model/attendees';
import { AttendeeRow } from '../../../../src/features/coffee/model/types';

const attendance = (overrides: Partial<AttendeeRow> = {}): AttendeeRow => ({
  id: 'a1',
  person_id: 'p1',
  coffee_event_id: 'e1',
  attended: false,
  person: {
    id: 'p1',
    name: 'Maria',
    phone: '31999999999',
    status: 'welcome_coffee',
    class_invite_sent_at: null,
  },
  presence: null,
  presenceEditable: true,
  returning: false,
  ...overrides,
});

describe('hasRowActions', () => {
  it('hides actions from anyone who cannot plan', () => {
    expect(hasRowActions(attendance(), false, false)).toBe(false);
  });

  it('hides actions for people returning after a coffee', () => {
    expect(hasRowActions(attendance({ returning: true }), true, false)).toBe(false);
  });

  it('shows the cancel action before the coffee date', () => {
    expect(hasRowActions(attendance(), true, false)).toBe(true);
  });

  it('keeps actions on coffee day while the presence is still editable', () => {
    expect(hasRowActions(attendance(), true, true)).toBe(true);
  });

  it('locks the presence once the class invite was sent', () => {
    const invited = attendance({ person: { ...attendance().person, class_invite_sent_at: '2026-12-01T10:00:00Z' } });

    expect(hasRowActions(invited, true, true)).toBe(false);
  });

  it('locks the presence when it is no longer editable', () => {
    expect(hasRowActions(attendance({ presenceEditable: false }), true, true)).toBe(false);
  });
});
