// Libs
import styled from 'styled-components';

export const ChapterList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const ChapterCard = styled.button<{ $read: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.base};
  background: ${({ $read, theme }) => ($read ? theme.colors.primarySoft : theme.colors.canvas)};
  border: 1px solid ${({ $read, theme }) => ($read ? theme.colors.primary : theme.colors.hairline)};
  border-radius: ${({ theme }) => theme.rounded.md};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.15s,
    background 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  & > svg {
    flex-shrink: 0;
    color: ${({ $read, theme }) => ($read ? theme.colors.luxe : theme.colors.mutedSoft)};
  }
`;

export const ChapterText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
`;

export const ChapterTitle = styled.span`
  font-size: ${({ theme }) => theme.typography.bodyMd.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;

export const ChapterStatus = styled.span<{ $read: boolean }>`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  color: ${({ $read, theme }) => ($read ? theme.colors.luxe : theme.colors.muted)};
`;
