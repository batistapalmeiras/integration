// Libs
import styled from 'styled-components';

export const CropImage = styled.img.attrs<{ $width: number; $height: number; $x: number; $y: number }>(
  ({ $width, $height, $x, $y }) => ({
    style: { width: `${$width}px`, height: `${$height}px`, transform: `translate(${$x}px, ${$y}px)` },
  }),
)<{ $width: number; $height: number; $x: number; $y: number }>`
  position: absolute;
  top: 0;
  left: 0;
  max-width: none;
  pointer-events: none;
`;
