// Libs
import { Button, formatCPF, maskPhone, ModalActions, ModalTitle } from 'bp-kit';
// Components
import { TonePill } from '../../../../../shared/components/StatusPill';
// Local
import { formatAnswer } from '../../../model/responses';
import { AnswerList } from '../styles/ResponseDetails';
import { FormDefinition, FormResponse } from '../../../model/types';

interface IResponseDetailsProps {
  form: FormDefinition;
  response: FormResponse;
  onRemove: () => void;
  onClose: () => void;
}

export function ResponseDetails({ form, response, onRemove, onClose }: IResponseDetailsProps) {
  const { person } = response;

  return (
    <>
      <ModalTitle onClose={onClose}>{person.name}</ModalTitle>
      <div>
        <TonePill $tone={response.status === 'confirmed' ? 'success' : 'warning'}>
          {response.status === 'confirmed' ? 'Confirmado' : 'Lista de espera'}
        </TonePill>
      </div>
      <AnswerList>
        {!response.isMember && (
          <>
            <div>
              <dt>Telefone</dt>
              <dd>{maskPhone(person.phone)}</dd>
            </div>
            <div>
              <dt>CPF</dt>
              <dd>{formatCPF(person.cpf)}</dd>
            </div>
            {person.email && (
              <div>
                <dt>E-mail</dt>
                <dd>{person.email}</dd>
              </div>
            )}
            <div>
              <dt>Cadastro</dt>
              <dd>Visitante, ainda sem cadastro</dd>
            </div>
          </>
        )}
        {response.offeringId && (
          <div>
            <dt>Curso</dt>
            <dd>{form.offerings.find((offering) => offering.id === response.offeringId)?.name}</dd>
          </div>
        )}
        {response.partnerName && (
          <div>
            <dt>Cônjuge</dt>
            <dd>{response.partnerName}</dd>
          </div>
        )}
        {form.fields.map((field) => (
          <div key={field.id}>
            <dt>{field.label}</dt>
            <dd>{formatAnswer(response.answers[field.id])}</dd>
          </div>
        ))}
      </AnswerList>
      <ModalActions>
        <Button type="button" variant="danger" onClick={onRemove}>
          Remover resposta
        </Button>
        <Button type="button" variant="secondary" onClick={onClose}>
          Voltar
        </Button>
      </ModalActions>
    </>
  );
}
