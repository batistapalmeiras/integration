// Libs
import { Empty, ModalTitle, Skeleton, text } from 'bp-kit';
// Components
import { BadgeRow, TextBadge } from '../../../components/CountBadge';
import { NeighborhoodRanking } from '../../../components/NeighborhoodRanking';
// Local
import { errorMessage } from '../../../lib/queryCache';
import { useNeighborhoodSummary } from '../../../queries/neighborhoods';
import { ModalListBleed } from '../styles';

interface Props {
  close: () => void;
  selectedKey: string | undefined;
  onSelect: (key: string | undefined) => void;
}

export function NeighborhoodsModal({ close, selectedKey, onSelect }: Props) {
  const { summary, loading, error } = useNeighborhoodSummary();

  return (
    <>
      <ModalTitle onClose={close}>Membros por bairro</ModalTitle>

      {loading && <Skeleton $h="240px" />}
      {!!error && <Empty title={text.feedback.loadError} description={errorMessage(error) ?? ''} />}

      {!loading && !error && summary.neighborhoods.length === 0 && (
        <Empty title="Nenhum bairro cadastrado" description="Os membros ainda não têm bairro e cidade no cadastro." />
      )}

      {summary.neighborhoods.length > 0 && (
        <>
          <BadgeRow>
            <TextBadge>{`${summary.neighborhoods.length} bairros`}</TextBadge>
            {summary.withoutNeighborhood > 0 && <TextBadge>{`${summary.withoutNeighborhood} sem bairro`}</TextBadge>}
          </BadgeRow>
          <ModalListBleed>
            <NeighborhoodRanking
              stats={summary.neighborhoods}
              selectedKey={selectedKey}
              onSelect={(key) => {
                onSelect(key === selectedKey ? undefined : key);
                close();
              }}
            />
          </ModalListBleed>
        </>
      )}
    </>
  );
}
