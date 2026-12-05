// Libs
import styled from 'styled-components';

export const SummarySection = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const BarRow = styled.div`
  display: grid;
  grid-template-columns: minmax(80px, 1fr) minmax(0, 2fr) 32px;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  color: ${({ theme }) => theme.colors.body};

  & > :last-child {
    text-align: right;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.ink};
  }
`;
