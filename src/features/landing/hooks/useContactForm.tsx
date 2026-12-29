// Libs
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Local
import { contactMailUrl } from '../model/contactMail';
import { ContactValues, contactSchema } from '../model/schemas';

export function useContactForm() {
  const { control, handleSubmit } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', message: '' },
  });

  const submit = handleSubmit((values) => window.location.assign(contactMailUrl(values)));

  return { control, submit };
}
