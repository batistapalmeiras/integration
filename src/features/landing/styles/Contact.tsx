// Libs
import styled from 'styled-components';

export const ContactForm = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.spacing.base};

  > :nth-child(n + 4) {
    grid-column: 1 / -1;
  }

  @media ${({ theme }) => theme.media.aboveMobile} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;
