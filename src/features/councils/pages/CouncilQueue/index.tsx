// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, Empty, LinkButton, Skeleton, text, useModal } from 'bp-kit';
import { CalendarDays, History, Plus } from 'lucide-react';
// Components
import { EntryTypeTable } from '../../../../shared/components/EntryTypeTable';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { PeopleCount } from '../../../../shared/components/PeopleCount';
import { currentCouncil } from '../../../../shared/domain/councils';
import { CouncilModal } from '../../components/CouncilModal';
import { formatDate } from '../../../../shared/domain/dates';
import { useCouncils } from '../../../../shared/queries/councils';
import { useMemberPhotoUrls } from '../../../../shared/queries/memberPhotos';
import { photoOwnersOf } from '../../../../shared/domain/memberPhotos';
import { AppRoute } from '../../../../routes/paths';
import { UserRole } from '../../../../shared/types/enums';
// Local
import { useRole } from '../../../access';
import { useQueue } from '../../hooks/useQueue';
import { CouncilBar, CouncilLabel } from './styles';

export function CouncilQueuePage() {
  const navigate = useNavigate();
  const role = useRole();
  const { open, close, modal } = useModal('drawer');
  const { rows, loading, error } = useQueue();

  const photoUrls =
    useMemberPhotoUrls(
      photoOwnersOf(rows),
      ['thumb'],
    ).data?.thumb ?? {};

  const council = currentCouncil(useCouncils().data ?? []);
  const isGeneralAdmin = role === UserRole.GeneralAdmin;

  return (
    <div>
      <PageHeader
        title="Conselho Administrativo"
        action={
          isGeneralAdmin && (
            <Button variant="secondary" onClick={() => open(<CouncilModal close={close} />)}>
              <Plus size={16} />
              Conselho
            </Button>
          )
        }
      />

      <CouncilBar>
        <CouncilLabel>
          <CalendarDays size={16} aria-hidden="true" />
          {council
            ? `Conselho Administrativo: ${formatDate(council.meetingDate)}`
            : 'Nenhum Conselho Administrativo criado'}
        </CouncilLabel>
        <LinkButton icon={<History size={16} />} onClick={() => navigate(AppRoute.CouncilsHistory)}>
          Histórico
        </LinkButton>
      </CouncilBar>

      {loading && <Skeleton $h="240px" />}

      {!loading && error && <Empty title={text.feedback.loadError} description={error} />}

      {!loading && !error && rows.length === 0 && (
        <Empty
          title="Ninguém aguardando o Conselho Administrativo"
          description="Quem concluir as aulas e preencher a ficha aparece aqui."
        />
      )}

      {!loading && !error && rows.length > 0 && (
        <>
          <PeopleCount count={rows.length} />
          <EntryTypeTable
            rows={rows}
            photoUrls={photoUrls}
            onSelect={(id) => navigate(`${AppRoute.Visitors}/${id}/detalhes?tab=membership&from=membership`)}
          />
        </>
      )}
      {modal}
    </div>
  );
}
