// Libs
import styled from 'styled-components';

export const Section = styled.section`
  max-width: 560px;

  & > [role='note'] {
    margin-block: ${({ theme }) => theme.spacing.md};
  }
`;
