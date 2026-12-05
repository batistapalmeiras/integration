// Libs
import styled from 'styled-components';

export const NameCell = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const NamePrimary = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const NameSubtitle = styled.span`
  display: none;
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
  color: ${({ theme }) => theme.colors.muted};
  margin-top: 2px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: block;
  }
`;
