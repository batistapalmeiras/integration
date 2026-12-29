// Libs
import styled, { css } from 'styled-components';

export const Backdrop = styled.section`
  padding: ${({ theme }) => theme.spacing.xl} 20px;
  background: ${({ theme }) => theme.gradients.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
`;

export const Art = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xl};

  img {
    width: 160px;
    height: auto;
  }
`;

export const Words = styled.div`
  display: flex;
  flex-direction: column;
  width: min(340px, 100%);
  container-type: inline-size;
`;

export const Line = styled.div<{ $alignEnd?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $alignEnd }) => ($alignEnd ? 'flex-end' : 'flex-start')};
  gap: 3cqw;
`;

const big = css`
  font-size: 15.5cqw;
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  white-space: nowrap;
`;

export const Word = styled.span`
  ${big}
`;

export const SlantedWord = styled.span`
  ${big}
  padding-left: 15cqw;
  font-style: italic;
`;

export const Aside = styled.span<{ $alignEnd?: boolean }>`
  font-size: max(9px, 2.6cqw);
  line-height: 1.7;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  text-align: ${({ $alignEnd }) => ($alignEnd ? 'right' : 'left')};
  white-space: pre-line;
`;
