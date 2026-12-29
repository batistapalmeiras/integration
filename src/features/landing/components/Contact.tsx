// Libs
import { Button, Textarea, TextInput } from 'bp-kit';
// Local
import { useContactForm } from '../hooks/useContactForm';
import { CONTACT_ANCHOR, CONTACT_PLACEHOLDER } from '../model/constants';
import { Container, Panel, Section, Title } from '../styles';
import { ContactForm } from '../styles/Contact';

export function Contact() {
  const { control, submit } = useContactForm();

  return (
    <Section id={CONTACT_ANCHOR} $soft>
      <Container data-reveal>
        <Title>Fale com a gente</Title>
        <Panel>
          <ContactForm onSubmit={submit} noValidate>
            <TextInput label="Nome" control={control} name="name" />
            <TextInput label="Email" control={control} name="email" type="email" />
            <TextInput label="Telefone" control={control} name="phone" mask="phone" inputMode="tel" />
            <Textarea label="Mensagem" control={control} name="message" placeholder={CONTACT_PLACEHOLDER} />
            <Button type="submit" fullWidth>
              Enviar!
            </Button>
          </ContactForm>
        </Panel>
      </Container>
    </Section>
  );
}
