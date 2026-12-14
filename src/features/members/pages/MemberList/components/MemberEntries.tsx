// Components
import { MEMBER_PHOTO_SIZE, MemberPhoto } from '../../../../../shared/components/MemberPhoto';
import { TonePill } from '../../../../../shared/components/StatusPill';
// Local
import { Couple } from '../../../../../shared/domain/couples';
import { MEMBERSHIP_STATUS_LABELS, MEMBERSHIP_STATUS_TONES, MemberRow  } from '../../../../../shared/domain/memberRecords';
import { ConfirmedChip, CoupleCard, CoupleGrid, MemberCardName, PhotoFrame } from '../styles/MemberEntries';
import { MemberCard } from '../styles';

type PhotoUrls = Record<string, string>;

interface IMemberTileContentProps {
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

export function MemberTileContent({ member, photoUrl, interactive = false }: IMemberTileContentProps) {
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
    </>
  );
}

interface ICoupleCardsProps {
  couples: Couple<MemberRow>[];
  photoUrls: PhotoUrls;
  onOpen?: (memberId: string) => void;
}

export function CoupleCards({
  couples,
  photoUrls,
  onOpen,
  gridRef,
}: ICoupleCardsProps & { gridRef: (element: HTMLElement | null) => void }) {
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
