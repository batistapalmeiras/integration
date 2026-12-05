// Libs
import styled from 'styled-components';

export const FilterBar = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
  min-width: 0;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const FilterItem = styled.button<{ $active: boolean }>`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  height: 40px;
  padding: 0 ${({ theme }) => theme.spacing.base};
  border: 0;
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme, $active }) => ($active ? theme.gradients.primary : 'transparent')};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 600;
  white-space: nowrap;
  color: ${({ theme, $active }) => ($active ? theme.colors.onPrimary : theme.colors.ink)};
  cursor: pointer;
  scroll-snap-align: center;
  transition: background 0.15s;

  &:hover {
    background: ${({ theme, $active }) => ($active ? theme.gradients.primary : theme.colors.surfaceSoft)};
  }
`;

export const FilterCount = styled.span<{ $active: boolean }>`
  min-width: 22px;
  padding: ${({ theme }) => theme.spacing.xxs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme, $active }) => ($active ? 'rgba(255, 255, 255, 0.28)' : theme.colors.surfaceSoft)};
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
  font-weight: 600;
  text-align: center;
  color: ${({ theme, $active }) => ($active ? theme.colors.onPrimary : theme.colors.muted)};
`;
