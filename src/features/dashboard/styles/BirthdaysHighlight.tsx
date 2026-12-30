// React
import { Link } from 'react-router-dom';
// Libs
import styled from 'styled-components';
// Local
import { AgendaItem } from '.';

export const AreaHeading = styled.div<{ $area: string }>`
  grid-area: ${({ $area }) => $area};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

export const BirthdayLink = styled(AgendaItem).attrs({ as: Link })<{ to: string }>`
  color: inherit;
  text-decoration: none;
`;
