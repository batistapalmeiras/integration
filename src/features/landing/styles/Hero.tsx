// Libs
import styled from 'styled-components';

export const Banner = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: clamp(280px, 52vh, 420px);
  padding: 20px;

  > img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    content: '';
  }
`;

export const Heading = styled.h1`
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  white-space: nowrap;
`;
