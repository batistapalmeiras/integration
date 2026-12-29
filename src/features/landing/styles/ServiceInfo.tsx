// Libs
import styled from 'styled-components';
// Local
import { Panel } from '.';

export const InfoCard = styled(Panel)`
  @media ${({ theme }) => theme.media.mobile} {
    display: grid;
    grid-template-columns: auto 1fr;
    align-content: start;
    column-gap: ${({ theme }) => theme.spacing.base};
    row-gap: 4px;

    > :first-child {
      grid-row: span 2;
    }
  }
`;

export const InfoIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.rounded.sm};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.luxe};

  @media ${({ theme }) => theme.media.mobile} {
    width: 40px;
    height: 40px;
  }
`;

export const Lines = styled.p`
  margin: 0;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.body};
  white-space: pre-line;
`;

export const Welcome = styled.h2`
  margin: 0;
  padding: 40px ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.rounded.lg};
  background: ${({ theme }) => theme.gradients.primary};
  font-size: clamp(28px, 3vw, 32px);
  text-align: center;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.onPrimary};

  @media ${({ theme }) => theme.media.mobile} {
    padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.base};
    font-size: 22px;
  }
`;
