// Libs
import styled from 'styled-components';

export const OfferingText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const OfferingTotal = styled.p`
  margin: ${({ theme }) => theme.spacing.sm} 0 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;
