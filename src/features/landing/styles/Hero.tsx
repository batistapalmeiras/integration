// Libs
import styled from 'styled-components';

export const Banner = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: clamp(280px, 52vh, 420px);
  padding: 20px;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    content: '';
  }
`;

export const Frame = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 820px;
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.base};
  border: 1px solid rgba(255, 255, 255, 0.7);
  text-align: center;
  color: #fff;
`;

export const Headline = styled.h1`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  column-gap: ${({ theme }) => theme.spacing.base};
  margin: 0;

  span {
    font-size: clamp(16px, 2.2vw, 26px);
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }

  strong {
    font-family: 'Caveat Brush', cursive;
    font-size: clamp(44px, 6vw, 72px);
    font-weight: 400;
    line-height: 1.1;
  }
`;
