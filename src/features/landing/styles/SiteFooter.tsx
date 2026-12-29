// Libs
import styled from 'styled-components';

export const Footer = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.xl} 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};

  img {
    width: auto;
    height: 40px;
  }

  div {
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.xs};
  }
`;
