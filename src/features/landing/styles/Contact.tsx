// Libs
import styled from 'styled-components';
// Local
import { Container } from '.';

export const Narrow = styled(Container)`
  max-width: 560px;
`;

export const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.base};
`;
