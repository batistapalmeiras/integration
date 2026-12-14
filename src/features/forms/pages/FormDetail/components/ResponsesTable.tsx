// React
import { Fragment } from 'react';
// Libs
import { Empty, maskPhone } from 'bp-kit';
// Components
import { Table, TableWrapper, Td, Th, Tr } from '../../../../../shared/components/Table';
import { TonePill } from '../../../../../shared/components/StatusPill';
// Local
import { seatsOf } from '../../../model/responses';
import { Muted } from '../../../styles/index';
import { NameCell, NameLine, PositionBadge } from '../styles/ResponsesTable';
import { FormOffering, FormResponse } from '../../../model/types';

interface IResponsesTableProps {
  responses: FormResponse[];
  emptyTitle: string;
  emptyDescription: string;
  onOpen: (response: FormResponse) => void;
  waitlist?: boolean;
  offerings?: FormOffering[];
}

export function ResponsesTable({ responses, emptyTitle, emptyDescription, onOpen, waitlist, offerings = [] }: IResponsesTableProps) {
  if (responses.length === 0) return <Empty title={emptyTitle} description={emptyDescription} />;

  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            {waitlist && <Th $shrink>Posição</Th>}
            <Th>Nome</Th>
            {offerings.length > 0 && <Th>Curso</Th>}
            <Th $hideOnMobile>Telefone</Th>
          </tr>
        </thead>
        <tbody>
          {responses.map((response, index) => {
            const position =
              responses
                .slice(0, index)
                .filter((previous) => previous.offeringId === response.offeringId)
                .reduce((total, previous) => total + seatsOf(previous), 0) + 1;

            const offeringName = offerings.find((offering) => offering.id === response.offeringId)?.name;
            return (
            <Fragment key={response.id}>
            <Tr $clickable onClick={() => onOpen(response)}>
              {waitlist && (
                <Td $shrink>
                  <PositionBadge>{position}</PositionBadge>
                </Td>
              )}
              <Td>
                <NameCell>
                  <NameLine>
                    {response.person.name}
                    {!response.isMember && <TonePill $tone="info">Visitante</TonePill>}
                  </NameLine>
                </NameCell>
              </Td>
              {offerings.length > 0 && <Td>{offeringName}</Td>}
              <Td $hideOnMobile>{maskPhone(response.person.phone)}</Td>
            </Tr>
            {response.partnerName && (
              <Tr $clickable onClick={() => onOpen(response)}>
                {waitlist && (
                  <Td $shrink>
                    <PositionBadge>{position + 1}</PositionBadge>
                  </Td>
                )}
                <Td>
                  <NameLine>{response.partnerName}</NameLine>
                </Td>
                {offerings.length > 0 && <Td>{offeringName}</Td>}
                <Td $hideOnMobile>
                  <Muted>—</Muted>
                </Td>
              </Tr>
            )}
            </Fragment>
          );
          })}
        </tbody>
      </Table>
    </TableWrapper>
  );
}
