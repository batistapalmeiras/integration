// Libs
import styled from 'styled-components';

export const FramedCircle = styled.span<{ $size: number }>`
  position: relative;
  flex-shrink: 0;
  display: inline-block;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme }) => theme.colors.surfaceSoft};
`;
