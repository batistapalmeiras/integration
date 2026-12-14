// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Pagination, text } from 'bp-kit';
// Components
import { PaginationWrap } from '../../../../shared/components/ListLayout';
import { NameWithAvatar } from '../../../../shared/components/NameWithAvatar';
import {
  List,
  ListChevron,
  ListGrow,
  ListHeader,
  ListItem,
  ListRowButton,
  ListRowText,
  ListSlot,
  ListStatusCell,
} from '../../../../shared/components/List';
import { StatusPill } from '../../../../shared/components/StatusPill';
// Local
import { Person } from '../../model/types';
import { AppRoute } from '../../../../routes/paths';

interface IVisitorListProps {
  rows: Person[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function VisitorList({ rows, page, totalPages, onPageChange }: IVisitorListProps) {
  const navigate = useNavigate();

  return (
    <>
      <List>
        <ListHeader aria-hidden="true">
          <ListGrow>{text.fields.name}</ListGrow>
          <ListStatusCell>{text.fields.status}</ListStatusCell>
          <ListSlot $width={16} />
        </ListHeader>
        {rows.map((person) => (
          <ListItem key={person.id}>
            <ListRowButton type="button" onClick={() => navigate(`${AppRoute.Visitors}/${person.id}`)}>
              <ListRowText>
                <NameWithAvatar name={person.name} />
              </ListRowText>
              <ListStatusCell>
                <StatusPill person={person} compact />
              </ListStatusCell>
              <ListChevron />
            </ListRowButton>
          </ListItem>
        ))}
      </List>

      {totalPages > 1 && (
        <PaginationWrap>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
        </PaginationWrap>
      )}
    </>
  );
}
