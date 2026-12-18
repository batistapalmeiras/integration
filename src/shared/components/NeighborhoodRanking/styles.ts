// Libs
import styled, { css } from 'styled-components';
// Components
import { ListItem, ListRowButton } from '../List';

export const NeighborhoodList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const CitySection = styled.section`
  &:not(:first-child) {
    margin-top: ${({ theme }) => theme.spacing.base};
  }
`;

export const CityHeading = styled.h3`
  position: sticky;
  top: 0;
  z-index: 1;
  background: ${({ theme }) => theme.colors.canvas};
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  margin: 0;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
`;

export const NeighborhoodBody = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const NeighborhoodLabel = styled.span`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const NeighborhoodNumbers = styled.span`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const NeighborhoodName = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  color: ${({ theme }) => theme.colors.ink};
`;

export const NeighborhoodShare = styled.span`
  flex-shrink: 0;
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;

export const NeighborhoodDetail = styled.span`
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
  color: ${({ theme }) => theme.colors.muted};
`;

export const RankingButton = styled(ListRowButton)`
  align-self: stretch;
  padding: ${({ theme }) => theme.spacing.md};
`;

export const RankingItem = styled(ListItem)<{ $selected: boolean }>`
  padding: 0;
  scroll-margin-top: 48px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.hairlineSoft};

  & + & {
    border-top: none;
  }

  ${({ $selected, theme }) =>
    $selected &&
    css`
      background: ${theme.colors.primarySoft};

      ${NeighborhoodName}, ${NeighborhoodShare} {
        font-weight: 700;
        color: ${theme.colors.luxe};
      }
    `}
`;
