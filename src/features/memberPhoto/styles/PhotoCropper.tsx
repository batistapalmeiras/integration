// Libs
import styled from 'styled-components';

export const CropViewport = styled.div<{ $size: number }>`
  position: relative;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  margin: ${({ theme }) => theme.spacing.base} auto 0;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.rounded.sm};
  background: ${({ theme }) => theme.colors.ink};
  touch-action: none;
  cursor: grab;
  user-select: none;

  &:active {
    cursor: grabbing;
  }
`;

export const CropMask = styled.div`
  position: absolute;
  inset: 0;
  border-radius: ${({ theme }) => theme.rounded.full};
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.5);
  pointer-events: none;
`;

export const ZoomRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  max-width: 280px;
  margin: ${({ theme }) => theme.spacing.base} auto 0;
  color: ${({ theme }) => theme.colors.muted};
`;

export const ZoomRange = styled.input`
  flex: 1;
  accent-color: ${({ theme }) => theme.colors.primary};
`;
