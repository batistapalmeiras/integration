// Components
import { ConsolidationPill } from '../../../components/ConsolidationPill';
import { MEMBER_PHOTO_SIZE, MemberPhoto } from '../../../components/MemberPhoto';
import { TonePill } from '../../../components/StatusPill';
// Local
import { Couple } from '../../../domain/couples';
import { MEMBERSHIP_STATUS_LABELS, MEMBERSHIP_STATUS_TONES } from '../../../domain/memberRecords';
import { MemberRow } from '../../../repositories/memberRecords';
import { ConfirmedChip, CoupleCard, CoupleGrid, MemberCard, MemberCardName, PhotoFrame } from '../styles';

type PhotoUrls = Record<string, string>;

interface EntryProps {
  member: MemberRow;
  photoUrl: string | null;
  interactive?: boolean;
}

function StatusPill({ member }: { member: MemberRow }) {
  return (
    <TonePill $tone={MEMBERSHIP_STATUS_TONES[member.membership_status]}>
      {MEMBERSHIP_STATUS_LABELS[member.membership_status]}
    </TonePill>
  );
}

export function MemberTileContent({ member, photoUrl, interactive = false }: EntryProps) {
  return (
    <>
      <PhotoFrame>
        <MemberPhoto url={photoUrl} size={MEMBER_PHOTO_SIZE} shape="square" interactive={interactive} fluid />
        {member.registrationConfirmed && (
          <ConfirmedChip>
            <TonePill $tone="success" title="Cadastro confirmado">
              Confirmado
            </TonePill>
          </ConfirmedChip>
        )}
      </PhotoFrame>
      <MemberCardName>{member.name}</MemberCardName>
      <StatusPill member={member} />
      {member.consolidation && <ConsolidationPill state={member.consolidation} />}
    </>
  );
}

interface CouplesProps {
  couples: Couple<MemberRow>[];
  photoUrls: PhotoUrls;
  onOpen?: (memberId: string) => void;
}

export function CoupleCards({
  couples,
  photoUrls,
  onOpen,
  gridRef,
}: CouplesProps & { gridRef: (element: HTMLElement | null) => void }) {
  return (
    <CoupleGrid ref={gridRef}>
      {couples.map((couple) => (
        <CoupleCard key={couple[0].id} role="group" aria-label={couple.map((member) => member.name).join(' e ')}>
          {couple.map((member) => (
            <MemberCard
              key={member.id}
              as={onOpen ? 'button' : 'div'}
              type={onOpen ? 'button' : undefined}
              $clickable={!!onOpen}
              onClick={onOpen ? () => onOpen(member.id) : undefined}
            >
              <MemberTileContent member={member} photoUrl={photoUrls[member.id] ?? null} interactive={!!onOpen} />
            </MemberCard>
          ))}
        </CoupleCard>
      ))}
    </CoupleGrid>
  );
}
