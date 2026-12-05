// React
import { useState } from 'react';
// Libs
import { ChipGroup, MultiSelect, RawSelect, SegmentedControl } from 'bp-kit';
// Components
import { FilterGroup, FiltersSheet } from '../../../components/FiltersSheet';
import { SwitchRow } from '../../../components/SwitchRow';
// Local
import { AGE_GROUPS, AGE_GROUP_NAMES, ageGroupLabel } from '../../../domain/ageGroups';
import { MEMBER_GROUPING_LABELS, MemberGrouping } from '../../../domain/couples';
import {
  COUPLE_FLAG_FILTER_HINTS,
  MEMBER_FLAG_FILTER_HINTS,
  MEMBER_FLAG_LABELS,
  MEMBER_FLAGS,
  MemberFlag,
} from '../../../domain/memberFlags';
import { MISSING_COMMUNITY_LABELS } from '../../../domain/missingCommunity';
import { pickKeys } from '../../../lib/useListParams';
import { REGISTRATION_FILTER_LABELS } from '../../../domain/registrationCampaign';
import { useNeighborhoodSummary } from '../../../queries/neighborhoods';
import { DEFAULT_MEMBER_FILTERS, filtersFor, isDefaultMemberFilters, MemberFilters } from '../filters';
import {
  GENDER_LABELS,
  GENDER_OPTIONS,
  MARITAL_STATUS_LABELS,
  MARITAL_STATUS_OPTIONS,
  MEMBERSHIP_STATUS_LABELS,
} from '../../../domain/memberRecords';
import { toOptions } from '../../../domain/text';
import { ENTRY_TYPE_LABELS } from '../../../types/church';
import { CheckboxFilter } from './CheckboxFilter';

const STATUS_OPTIONS = toOptions(MEMBERSHIP_STATUS_LABELS);
const ENTRY_TYPE_OPTIONS = toOptions(ENTRY_TYPE_LABELS);
const ALL_GENDERS = 'all';
const ALL_REGISTRATIONS = 'all';
const REGISTRATION_CHOICES = [{ value: ALL_REGISTRATIONS, label: 'Todos' }, ...toOptions(REGISTRATION_FILTER_LABELS)];
const GENDER_CHOICES = [{ value: ALL_GENDERS, label: 'Todos' }, ...GENDER_OPTIONS];
const AGE_GROUP_OPTIONS = AGE_GROUPS.map((group) => ({ value: group, label: ageGroupLabel(group) }));
const MISSING_COMMUNITY_OPTIONS = toOptions(MISSING_COMMUNITY_LABELS);
const GROUPING_OPTIONS = toOptions(MEMBER_GROUPING_LABELS);

interface Props {
  close: () => void;
  grouping: MemberGrouping;
  couplesAllowed: boolean;
  filters: MemberFilters;
  onApply: (grouping: MemberGrouping, filters: MemberFilters) => void;
}

export function MembersFiltersModal({ close, grouping, couplesAllowed, filters, onApply }: Props) {
  const [draftGrouping, setDraftGrouping] = useState(grouping);
  const [draft, setDraft] = useState(filters);
  const coupled = draftGrouping === 'couple';
  const { summary } = useNeighborhoodSummary();
  const neighborhoods = [...summary.neighborhoods].sort((a, b) =>
    a.neighborhood.localeCompare(b.neighborhood, 'pt-BR'),
  );
  const registration = draft.registration.length === 1 ? draft.registration[0] : ALL_REGISTRATIONS;
  const flagHints = coupled ? COUPLE_FLAG_FILTER_HINTS : MEMBER_FLAG_FILTER_HINTS;

  const change = <K extends keyof MemberFilters>(key: K, values: MemberFilters[K]) =>
    setDraft((current) => ({ ...current, [key]: values }));

  const toggleFlag = (item: MemberFlag) =>
    change('flag', draft.flag.includes(item) ? draft.flag.filter((value) => value !== item) : [...draft.flag, item]);

  const apply = () => {
    onApply(draftGrouping, filtersFor(draftGrouping, draft));
    close();
  };

  const clear = () => {
    onApply(draftGrouping, DEFAULT_MEMBER_FILTERS);
    close();
  };

  return (
    <FiltersSheet
      close={close}
      onApply={apply}
      onClear={clear}
      canClear={!isDefaultMemberFilters(filtersFor(draftGrouping, draft))}
    >
      {couplesAllowed && (
        <FilterGroup>
          <SegmentedControl
            label="Exibir"
            options={GROUPING_OPTIONS}
            value={draftGrouping}
            onChange={(value) => setDraftGrouping(pickKeys([value], MEMBER_GROUPING_LABELS)[0] ?? 'individual')}
          />
        </FilterGroup>
      )}

      <FilterGroup title="Situação do membro">
        <ChipGroup
          label="Situação"
          options={STATUS_OPTIONS}
          value={draft.status}
          onChange={(value) => change('status', pickKeys(value, MEMBERSHIP_STATUS_LABELS))}
        />

        {MEMBER_FLAGS.map((item) => (
          <SwitchRow
            key={item}
            title={MEMBER_FLAG_LABELS[item]}
            hint={flagHints[item]}
            checked={draft.flag.includes(item)}
            onChange={() => toggleFlag(item)}
          />
        ))}
      </FilterGroup>

      {!coupled && (
        <>
          <FilterGroup title="Cadastro">
            <SegmentedControl
              label="Status do cadastro"
              tone="primary"
              options={REGISTRATION_CHOICES}
              value={registration}
              onChange={(value) => change('registration', pickKeys([value], REGISTRATION_FILTER_LABELS))}
            />
          </FilterGroup>

          <FilterGroup title="Bairro">
            <RawSelect
              aria-label="Bairro"
              value={draft.neighborhood[0] ?? ''}
              onChange={(event) => change('neighborhood', event.target.value ? [event.target.value] : [])}
            >
              <option value="">Todos os bairros</option>
              {neighborhoods.map((stat) => (
                <option key={stat.key} value={stat.key}>
                  {stat.neighborhood}
                </option>
              ))}
            </RawSelect>
          </FilterGroup>

          <FilterGroup title="Comunidade">
            <CheckboxFilter
              options={MISSING_COMMUNITY_OPTIONS}
              value={draft.missing}
              onChange={(value) => change('missing', pickKeys(value, MISSING_COMMUNITY_LABELS))}
            />
          </FilterGroup>

          <FilterGroup title="Chegada à igreja">
            <CheckboxFilter
              label="Forma de entrada"
              options={ENTRY_TYPE_OPTIONS}
              value={draft.entryType}
              onChange={(value) => change('entryType', pickKeys(value, ENTRY_TYPE_LABELS))}
            />
          </FilterGroup>

          <FilterGroup title="Dados pessoais">
            <SegmentedControl
              label="Sexo"
              options={GENDER_CHOICES}
              value={draft.gender[0] ?? ALL_GENDERS}
              onChange={(value) => change('gender', pickKeys([value], GENDER_LABELS))}
            />

            <CheckboxFilter
              label="Estado civil"
              options={MARITAL_STATUS_OPTIONS}
              value={draft.maritalStatus}
              onChange={(value) => change('maritalStatus', pickKeys(value, MARITAL_STATUS_LABELS))}
            />

            <MultiSelect
              label="Faixa etária"
              options={AGE_GROUP_OPTIONS}
              value={draft.ageGroup}
              onChange={(value) => change('ageGroup', pickKeys(value, AGE_GROUP_NAMES))}
              emptyText="Todas"
              searchable={false}
            />
          </FilterGroup>
        </>
      )}
    </FiltersSheet>
  );
}
