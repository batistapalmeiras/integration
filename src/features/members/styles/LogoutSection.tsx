// Libs
import styled from 'styled-components';

export const Section = styled.section`
  max-width: 560px;
  margin-top: ${({ theme }) => theme.spacing.xl};
  padding-top: ${({ theme }) => theme.spacing.lg};
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
`;
