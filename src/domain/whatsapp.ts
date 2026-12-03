// Libs
import { firstNameOf, onlyDigits } from 'bp-kit';
// Local
import { AppRoute } from '../routes/paths';

export function buildWhatsAppLink(phone: string, text: string): string {
  const digits = onlyDigits(phone);
  const withCountryCode = digits.startsWith('55') ? digits : `55${digits}`;
  return `https://wa.me/${withCountryCode}?text=${encodeURIComponent(text)}`;
}

export function initialContactMessage(personName: string, volunteerName: string): string {
  const firstName = firstNameOf(personName);
  return `Olá, ${firstName}! Tudo bem? Sou ${firstNameOf(volunteerName)} e tenho um convite especial para você:`;
}

export function classInviteMessage(name: string): string {
  const firstName = firstNameOf(name);
  const signupUrl = `${window.location.origin}${AppRoute.IntegrationSignup}`;
  return [
    `Olá, ${firstName}!`,
    '',
    'Foi muito bom ter você conosco no nosso Café de Boas-vindas!',
    '',
    'Agora, se você tiver interesse, é hora de dar o próximo passo e participar das nossas aulas de Integração. Para que possamos nos organizar, pedimos que faça sua inscrição o quanto antes.',
    '',
    'No link você encontra os dias das nossas aulas.',
    '',
    'Preencha sua inscrição por este link:',
    '',
    signupUrl,
  ].join('\n');
}

export function membershipInterestMessage(name: string, completedClasses: boolean): string {
  const firstName = firstNameOf(name);
  const formUrl = `${window.location.origin}${AppRoute.MembershipInterest}`;
  const opening = completedClasses
    ? `Olá, ${firstName}! Você concluiu as 4 aulas de Integração 🎉 Agora é hora de preencher sua Ficha de Interesse do Conselho.`
    : `Olá, ${firstName}! Se você tem interesse em se tornar membro da nossa igreja, já pode preencher a Ficha de Interesse do Conselho — ela fica guardada e será analisada quando você concluir as aulas de Integração.`;
  return `${opening} Preencha por este link: ${formUrl}`;
}

export function makeupLessonMessage(name: string, lessonNumbers: number[]): string {
  const firstName = firstNameOf(name);
  const missed =
    lessonNumbers.length === 1
      ? `da Aula ${lessonNumbers[0]}`
      : `das Aulas ${lessonNumbers.slice(0, -1).join(', ')} e ${lessonNumbers[lessonNumbers.length - 1]}`;
  const makeupUrl = `${window.location.origin}${AppRoute.MakeupAttendance}`;
  return [
    `Olá, ${firstName}!`,
    '',
    `Notamos que você não pôde participar ${missed} da Integração.`,
    '',
    'Para repor, é só acessar o link abaixo, informar o seu WhatsApp, assistir ao vídeo da aula e confirmar sua presença:',
    '',
    makeupUrl,
    '',
    'A reposição é necessária para concluir o processo do Conselho.',
  ].join('\n');
}
