// Local
import { supabase } from '../lib/supabase';
import { MemberUpdateAnswers, SavedMemberData } from '../domain/memberUpdate';
import {
  MembershipEligibility,
  MembershipFormAnswers,
  MembershipInterestCheck,
  SmallGroupOption,
} from '../domain/publicMembership';

export interface CohortSchedule {
  cohort_name: string;
  lesson_dates: string[];
}

export interface IntegrationSignupAnswers {
  previousChurch: string;
  baptismInfo: string;
  conversionTestimony: string;
  maritalStatusStory: string;
}

export interface MakeupLessons {
  personName: string;
  cohortName: string;
  lessonNumbers: number[];
}

interface LessonsProgressRow {
  lessons_attended: number;
  lessons_total: number;
}

const toEligibility = (row: LessonsProgressRow): MembershipEligibility => ({
  lessonsAttended: row.lessons_attended,
  lessonsTotal: row.lessons_total,
});

export interface TeamContact {
  name: string;
  phone: string;
}

export type ContactStage = 'welcome' | 'class';

export async function listTeamContacts(stage: ContactStage): Promise<TeamContact[]> {
  const { data, error } = await supabase.rpc('team_contacts', { p_stage: stage });
  if (error) throw error;
  return data ?? [];
}

export async function getActiveCohortSchedule(): Promise<CohortSchedule | null> {
  const { data, error } = await supabase.rpc('get_active_cohort_schedule');
  if (error) throw error;
  return (data ?? [])[0] ?? null;
}

export async function checkWelcomeCoffeePhone(phone: string): Promise<string> {
  const { data, error } = await supabase.rpc('check_welcome_coffee_phone', { p_phone: phone }).single();
  if (error) throw error;
  return (data as { person_name: string }).person_name;
}

export async function submitIntegrationSignup(
  phone: string,
  answers: IntegrationSignupAnswers,
): Promise<CohortSchedule> {
  const { data, error } = await supabase
    .rpc('submit_integration_signup', {
      p_phone: phone,
      p_attending_since: null,
      p_previous_church: answers.previousChurch,
      p_baptism_info: answers.baptismInfo,
      p_conversion_testimony: answers.conversionTestimony,
      p_marital_status_story: answers.maritalStatusStory,
    })
    .single();
  if (error) throw error;
  return data;
}

export async function checkMakeupPhone(phone: string): Promise<MakeupLessons> {
  const { data, error } = await supabase.rpc('check_makeup_phone', { p_phone: phone }).single();
  if (error) throw error;
  return { personName: data.person_name, cohortName: data.cohort_name, lessonNumbers: data.lesson_numbers };
}

export async function confirmMakeupLesson(phone: string, lessonNumber: number, notes: string | null): Promise<void> {
  const { error } = await supabase.rpc('confirm_makeup_lesson', {
    p_phone: phone,
    p_lesson_number: lessonNumber,
    p_notes: notes,
  });
  if (error) throw error;
}

export async function checkMembershipInterestPhone(phone: string): Promise<MembershipInterestCheck> {
  const { data, error } = await supabase.rpc('check_membership_interest_phone', { p_phone: phone }).single();
  if (error) throw error;
  return {
    name: data.person_name,
    alreadySubmitted: data.already_submitted,
    ...toEligibility(data),
    saved: {
      email: data.email,
      birthDate: data.birth_date,
      gender: data.gender,
      cpf: data.cpf,
      maritalStatus: data.marital_status,
      profession: data.profession,
      zip: data.address_zip,
      street: data.address_street,
      number: data.address_number,
      complement: data.address_complement,
      neighborhood: data.address_neighborhood,
      city: data.address_city,
      state: data.address_state,
      entryType: data.entry_type,
      baptismChurch: data.baptism_church,
      originChurch: data.origin_church,
      previousChurch: data.previous_church,
      baptismInfo: data.baptism_info,
      maritalStatusStory: data.marital_status_story,
      ministryInterests: data.ministry_interests,
      wantsSmallGroup: data.wants_small_group,
      smallGroupId: data.small_group_id,
      secretSociety: data.secret_society,
      membershipNote: data.membership_note,
    },
  };
}

const membershipAnswerParams = (answers: MembershipFormAnswers) => ({
  p_phone: answers.phone,
  p_name: answers.name,
  p_gender: answers.gender,
  p_cpf: answers.cpf,
  p_birth_date: answers.birthDate,
  p_marital_status: answers.maritalStatus,
  p_profession: answers.profession,
  p_email: answers.email,
  p_address_zip: answers.zip,
  p_address_street: answers.street,
  p_address_number: answers.number,
  p_address_complement: answers.complement,
  p_address_neighborhood: answers.neighborhood,
  p_address_city: answers.city,
  p_address_state: answers.state,
  p_entry_type: answers.entryType,
  p_baptism_church: answers.baptismChurch,
  p_last_church: answers.lastChurch,
  p_ministry_interests: answers.ministryInterests,
  p_wants_small_group: answers.wantsSmallGroup,
  p_small_group_id: answers.smallGroupId,
  p_secret_society: answers.secretSociety,
  p_membership_note: answers.membershipNote,
  p_photo_token: answers.photoToken,
});

export async function submitMembershipForm(answers: MembershipFormAnswers): Promise<MembershipEligibility> {
  const { data, error } = await supabase.rpc('submit_membership_form', membershipAnswerParams(answers)).single();
  if (error) throw error;
  return toEligibility(data);
}

export async function checkMembershipSignupCpf(cpf: string): Promise<void> {
  const { error } = await supabase.rpc('check_membership_signup_cpf', { p_cpf: cpf });
  if (error) throw error;
}

export async function submitMembershipSignup(answers: MembershipFormAnswers): Promise<void> {
  const { error } = await supabase.rpc('submit_membership_signup', membershipAnswerParams(answers));
  if (error) throw error;
}

const MEMBER_UPDATE_DONE_HINT = 'member_update_done';

export async function checkMemberUpdateCpf(cpf: string): Promise<SavedMemberData | null> {
  const { data, error } = await supabase.rpc('check_member_update_cpf', { p_cpf: cpf }).single();
  if (error?.hint === MEMBER_UPDATE_DONE_HINT) return null;
  if (error) throw error;
  return {
    name: data.person_name,
    gender: data.gender,
    birthDate: data.birth_date,
    maritalStatus: data.marital_status,
    profession: data.profession,
    phone: data.phone,
    email: data.email,
    zip: data.address_zip,
    street: data.address_street,
    number: data.address_number,
    complement: data.address_complement,
    neighborhood: data.address_neighborhood,
    city: data.address_city,
    state: data.address_state,
    confirmed: data.confirmed,
  };
}

export async function submitMemberUpdate(answers: MemberUpdateAnswers): Promise<void> {
  const { error } = await supabase.rpc('submit_member_update', {
    p_cpf: answers.cpf,
    p_name: answers.name,
    p_gender: answers.gender,
    p_birth_date: answers.birthDate,
    p_marital_status: answers.maritalStatus,
    p_profession: answers.profession,
    p_phone: answers.phone,
    p_email: answers.email,
    p_address_zip: answers.zip,
    p_address_street: answers.street,
    p_address_number: answers.number,
    p_address_complement: answers.complement,
    p_address_neighborhood: answers.neighborhood,
    p_address_city: answers.city,
    p_address_state: answers.state,
  });
  if (error) throw error;
}

export async function submitMemberProfession(cpf: string, profession: string): Promise<void> {
  const { error } = await supabase.rpc('submit_member_profession', { p_cpf: cpf, p_profession: profession });
  if (error) throw error;
}

export async function listPublicMinistryNames(): Promise<string[]> {
  const { data, error } = await supabase.rpc('list_ministries');
  if (error) throw error;
  return ((data ?? []) as { name: string }[]).map((ministry) => ministry.name);
}

export async function listPublicSmallGroups(): Promise<SmallGroupOption[]> {
  const { data, error } = await supabase.rpc('list_small_groups');
  if (error) throw error;
  return data ?? [];
}
