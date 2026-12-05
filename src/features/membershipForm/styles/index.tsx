// Libs
import styled from 'styled-components';

export const ChapterNumber = styled.span`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.luxe};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const PhotoPreview = styled.div`
  display: flex;
  justify-content: center;
`;
