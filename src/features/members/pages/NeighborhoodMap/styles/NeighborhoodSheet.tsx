// Libs
import styled from 'styled-components';

export const Sheet = styled.section`
  position: absolute;
  left: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  bottom: calc(${({ theme }) => theme.spacing.md} + env(safe-area-inset-bottom));
  max-width: 560px;
  margin-inline: auto;
  border-radius: ${({ theme }) => theme.rounded.lg};
  background: ${({ theme }) => theme.colors.canvas};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  overflow: hidden;
`;

export const SheetHeader = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  min-height: 72px;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
`;

export const SheetTitle = styled.span`
  flex: 1;
  font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;

export const SheetChevron = styled.span<{ $open: boolean }>`
  display: flex;
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.mutedSoft};
  transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
  transition: transform 0.25s ease;
`;

export const SheetBody = styled.div<{ $open: boolean }>`
  max-height: ${({ $open }) => ($open ? '55vh' : '0')};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  overflow-y: auto;
  transition:
    max-height 0.25s ease,
    visibility 0.25s;
`;

export const SheetAction = styled.div`
  padding: 0 ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.md};

  & > button {
    width: 100%;
  }
`;
