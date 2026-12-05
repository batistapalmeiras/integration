// Libs
import styled from 'styled-components';

export const MemberGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.sm};
  }
`;

export const MemberCard = styled.div<{ $clickable: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
`;

export const CountGroup = styled.div`
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const FloatingActions = styled.div<{ $hidden: boolean }>`
  position: fixed;
  left: 50%;
  bottom: calc(${({ theme }) => theme.spacing.md} + 56px + env(safe-area-inset-bottom));
  z-index: 90;
  display: flex;
  align-items: center;
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme }) => theme.colors.ink};
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};
  pointer-events: ${({ $hidden }) => ($hidden ? 'none' : 'auto')};
  transform: translate(-50%, ${({ $hidden }) => ($hidden ? '24px' : '0')});
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
`;

export const FloatingAction = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.lg};
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.canvas};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;

  & + & {
    border-left: 1px solid rgba(255, 255, 255, 0.25);
  }
`;

export const FloatingActionsClearance = styled.div`
  height: calc(${({ theme }) => theme.spacing.xxl} + ${({ theme }) => theme.spacing.md});
`;

export const CountActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;
