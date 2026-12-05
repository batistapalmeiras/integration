// Libs
import styled from 'styled-components';

export const IntroTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.displayMd.fontSize};
  font-weight: ${({ theme }) => theme.typography.displayMd.fontWeight};
  line-height: ${({ theme }) => theme.typography.displayMd.lineHeight};
  color: ${({ theme }) => theme.colors.ink};
`;

export const IntroText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  line-height: ${({ theme }) => theme.typography.bodySm.lineHeight};
  color: ${({ theme }) => theme.colors.body};
`;

export const FactRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const Fact = styled.span<{ $highlight?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.rounded.full};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
  font-weight: 600;
  background: ${({ theme, $highlight }) => ($highlight ? theme.colors.primarySoft : theme.colors.surfaceStrong)};
  color: ${({ theme, $highlight }) => ($highlight ? theme.colors.luxe : theme.colors.body)};
`;
