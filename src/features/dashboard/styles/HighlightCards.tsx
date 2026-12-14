// Libs
import styled from 'styled-components';

export const Highlights = styled.div<{ $count: number; $minCardWidth: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $count }) => $count}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.md};

  @container dashboard (max-width: ${({ $count, $minCardWidth }) => $count * $minCardWidth}px) {
    grid-template-columns: repeat(${({ $count }) => Math.ceil($count / 2)}, minmax(0, 1fr));
  }

  @container dashboard (max-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const StatRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  @container (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

export const StatText = styled.div<{ $singleLine?: boolean }>`
  flex: 1;
  min-width: 0;

  p {
    white-space: ${({ $singleLine }) => ($singleLine ? 'nowrap' : 'normal')};
    overflow: ${({ $singleLine }) => ($singleLine ? 'hidden' : 'visible')};
    text-overflow: ${({ $singleLine }) => ($singleLine ? 'ellipsis' : 'clip')};
  }
`;
