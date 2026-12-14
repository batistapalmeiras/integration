// Libs
import { Button, Card, Typography } from 'bp-kit';
import { RotateCcw } from 'lucide-react';
// Components
import { FormActions } from '../../../../../shared/components/FormLayout';
// Local
import { Hint } from '../../../components/Hint';
import { NoticeBody, NoticeText } from '../styles/StatusNotice';

interface IWaitingNoticeProps {
  who: string;
}

export function WaitingNotice({ who }: IWaitingNoticeProps) {
  return (
    <Card>
      <NoticeBody>
        <NoticeText>
          <Typography type="label">Aguardando {who}</Typography>
          <Hint>Esta etapa é conduzida por outra equipe.</Hint>
        </NoticeText>
      </NoticeBody>
    </Card>
  );
}

interface IArchivedNoticeProps {
  canReactivate: boolean;
  onReactivate: () => Promise<unknown>;
}

export function ArchivedNotice({ canReactivate, onReactivate }: IArchivedNoticeProps) {
  return (
    <Card>
      <NoticeBody>
        <NoticeText>
          <Typography type="label">Arquivado</Typography>
          <Hint>Saiu do processo de integração.</Hint>
        </NoticeText>
        {canReactivate && (
          <FormActions>
            <Button variant="secondary" onClick={() => onReactivate()}>
              <RotateCcw size={16} />
              Reativar
            </Button>
          </FormActions>
        )}
      </NoticeBody>
    </Card>
  );
}
