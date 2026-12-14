// Libs
import styled from 'styled-components';
// Components
import { PROFILE_ROW_HEIGHT, PROFILE_ROW_TOP_GAP } from '../../../../../shared/components/Layout/styles';

export const TopBar = styled.div<{ $scrolled: boolean }>`
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  margin: calc(-1 * (${({ theme }) => theme.spacing.lg} + env(safe-area-inset-top))) calc(-1 * var(--page-gutter, 0px))
    ${({ theme }) => theme.spacing.md};
  min-height: 64px;
  box-sizing: border-box;
  padding: calc(${({ theme }) => theme.spacing.sm} + env(safe-area-inset-top))
    calc(var(--page-gutter, 0px) + ${({ $scrolled }) => ($scrolled ? '0px' : 'var(--profile-reserve, 0px)')})
    ${({ theme }) => theme.spacing.sm} var(--page-gutter, 0px);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 1px 0 ${({ theme, $scrolled }) => ($scrolled ? theme.colors.hairline : 'transparent')};

  @media ${({ theme }) => theme.media.mobile} {
    margin-top: calc(-1 * (env(safe-area-inset-top) + ${PROFILE_ROW_TOP_GAP}));
    min-height: calc(${PROFILE_ROW_HEIGHT} + ${PROFILE_ROW_TOP_GAP} + env(safe-area-inset-top));
    padding-top: calc(env(safe-area-inset-top) + ${PROFILE_ROW_TOP_GAP});
    padding-bottom: 0;
  }

  @media ${({ theme }) => theme.media.aboveMobile} {
    margin-top: 0;
    padding-top: ${({ theme }) => theme.spacing.sm};
  }
`;

export const BackLink = styled.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  padding: 0;
  border: none;
  background: transparent;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  font-weight: ${({ theme }) => theme.typography.titleMd.fontWeight};
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;
`;

export const BarTitle = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  font-weight: ${({ theme }) => theme.typography.titleMd.fontWeight};
  color: ${({ theme }) => theme.colors.ink};
`;

export const BarButton = styled.button<{ $outlined?: boolean }>`
  margin-left: auto;
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid ${({ theme, $outlined }) => ($outlined ? theme.colors.hairline : 'transparent')};
  border-radius: ${({ theme }) => theme.rounded.full};
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;
`;

export const FilterCount = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme }) => theme.gradients.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 11px;
  font-weight: 600;
`;
