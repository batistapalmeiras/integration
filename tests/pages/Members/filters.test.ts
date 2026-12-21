// Local
import { matchesMember } from '../../../src/features/members/model/filters';
import { NO_MEMBER_FILTERS } from '../../../src/features/members/model/constants';
import { MemberRow } from '../../../src/shared/domain/memberRecords';

const member = (overrides: Partial<MemberRow>): MemberRow => ({
  id: 'p1',
  name: 'Ana Souza',
  phone: null,
  entry_type: null,
  membership_status: 'active',
  photo: null,
  flags: [],
  birthDate: null,
  gender: null,
  maritalStatus: null,
  inSmallGroup: true,
  inMinistry: true,
  neighborhood: null,
  ...overrides,
});

const matches = (row: MemberRow, missing: ('small_group' | 'ministry')[]) =>
  matchesMember(row, { ...NO_MEMBER_FILTERS, missing }, '', '2026-11-23');

describe('members without a small group or a ministry', () => {
  it('keeps everyone when nothing is chosen', () => {
    expect(matches(member({}), [])).toBe(true);
  });

  it('keeps only who has no small group', () => {
    expect(matches(member({ inSmallGroup: false }), ['small_group'])).toBe(true);
    expect(matches(member({ inMinistry: false }), ['small_group'])).toBe(false);
  });

  it('keeps only who has no ministry', () => {
    expect(matches(member({ inMinistry: false }), ['ministry'])).toBe(true);
    expect(matches(member({ inSmallGroup: false }), ['ministry'])).toBe(false);
  });

  it('keeps only who lacks both when both are chosen', () => {
    const both: ('small_group' | 'ministry')[] = ['small_group', 'ministry'];
    expect(matches(member({ inSmallGroup: false, inMinistry: false }), both)).toBe(true);
    expect(matches(member({ inSmallGroup: false }), both)).toBe(false);
    expect(matches(member({ inMinistry: false }), both)).toBe(false);
    expect(matches(member({}), both)).toBe(false);
  });
});
