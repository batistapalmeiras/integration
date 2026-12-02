// Libs
import styled, { css } from 'styled-components';

const COMPACT_BREAKPOINT = '744px';

const PROFILE_ROW_HEIGHT = '48px';

export const ReserveProfile = styled.div<{ $profileSlot: boolean }>`
  padding-right: var(--profile-reserve, 0px);

  ${({ $profileSlot, theme }) =>
    $profileSlot &&
    css`
      display: flex;
      align-items: center;
      min-height: ${PROFILE_ROW_HEIGHT};
      margin-bottom: ${theme.spacing.md};

      && > * {
        flex: 1;
        min-width: 0;
        margin-bottom: 0;
      }
    `}
`;

export const StickyBar = styled.div<{ $stuck: boolean }>`
  position: sticky;
  top: var(--sticky-top, 0px);
  z-index: 40;
  background: ${({ theme }) => theme.colors.canvas};
  margin-inline: calc(-1 * var(--page-gutter, 0px));
  padding-inline: var(--page-gutter, 0px);
  padding-block: ${({ $stuck, theme }) => ($stuck ? theme.spacing.sm : '0')};
  border-bottom: 1px solid ${({ $stuck, theme }) => ($stuck ? theme.colors.hairline : 'transparent')};
`;

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-width: 744px) {
    & > button:not([aria-label]) {
      width: 100%;
    }
  }
`;

export const Wrapper = styled.div<{ $compact: boolean }>`
  margin-bottom: ${({ theme }) => theme.spacing.md};

  ${({ $compact, theme }) =>
    $compact &&
    css`
      @media (max-width: ${COMPACT_BREAKPOINT}) {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        margin-bottom: 0;
      }
    `}
`;

export const Back = styled.button<{ $compact: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  margin-left: -${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  border: none;
  border-radius: ${({ theme }) => theme.rounded.full};
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;
  transition: background 0.15s;

  ${({ $compact }) =>
    $compact &&
    css`
      @media (max-width: ${COMPACT_BREAKPOINT}) {
        margin-bottom: 0;
      }
    `}

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceStrong};
  }
`;

export const Row = styled.div<{ $actionAlign: 'center' | 'end' }>`
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: ${({ $actionAlign }) => ($actionAlign === 'end' ? 'flex-end' : 'center')};
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.base};
`;

export const Heading = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  min-width: 0;
`;

export const Titles = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const Title = styled.h2<{ $compact: boolean }>`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.displaySm.fontSize};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  line-height: 1.2;

  ${({ $compact, theme }) =>
    $compact &&
    css`
      @media (max-width: ${COMPACT_BREAKPOINT}) {
        font-size: ${theme.typography.titleMd.fontSize};
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `}
`;

export const Subtitle = styled.div<{ $compact: boolean }>`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodyMd.fontSize};
  color: ${({ theme }) => theme.colors.muted};

  ${({ $compact }) =>
    $compact &&
    css`
      @media (max-width: ${COMPACT_BREAKPOINT}) {
        display: none;
      }
    `}
`;
