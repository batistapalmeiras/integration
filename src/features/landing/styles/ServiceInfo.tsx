// Libs
import styled from 'styled-components';

export const InfoIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.rounded.sm};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.luxe};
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
`;
