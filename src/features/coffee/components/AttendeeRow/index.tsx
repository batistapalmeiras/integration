// Libs
import { Archive, Check, Pencil, X } from 'lucide-react';
// Components
import { ListChevron, ListItem, ListItemRow, ListStatusCell } from '../../../../shared/components/List';
import { NameWithAvatar } from '../../../../shared/components/NameWithAvatar';
import { StatusPill } from '../../../../shared/components/StatusPill';
// Local
import { hasRowActions } from '../../model/attendees';
import { PRESENCE_LABELS } from '../../model/constants';
import { PresenceChoice, AttendeeRow as Attendee  } from '../../model/types';
import { IconAction, PersonLink, PresenceTag, RowActions } from '../../styles/AttendeeRow';

interface IAttendeeRowProps {
  attendance: Attendee;
  canPlan: boolean;
  canMark: boolean;
  onOpenProfile: (personId: string) => void;
  onCancel: (personId: string, personName: string) => void;
  onMark: (attendance: Attendee, presence: PresenceChoice) => void;
  onChangePresence: (attendance: Attendee) => void;
}

export function AttendeeRow({
  attendance,
  canPlan,
  canMark,
  onOpenProfile,
  onCancel,
  onMark,
  onChangePresence,
}: IAttendeeRowProps) {
  const { person, presence } = attendance;
  const openProfile = () => onOpenProfile(person.id);

  return (
    <ListItem>
      <ListItemRow>
        <PersonLink type="button" onClick={openProfile}>
          <NameWithAvatar name={person.name} />
        </PersonLink>

        {hasRowActions(attendance, canPlan, canMark) ? (
          <RowActions>
            {!(canMark && presence) && (
              <IconAction
                type="button"
                aria-label={`Cancelou: ${person.name} avisou que não vem`}
                title="Cancelou (avisou que não vem)"
                onClick={() => onCancel(person.id, person.name)}
              >
                <Archive size={16} />
              </IconAction>
            )}

            {canMark && presence && (
              <PresenceTag
                $tone={presence === 'came' ? 'success' : 'danger'}
                aria-label={`${PRESENCE_LABELS[presence]}: ${person.name}. Toque para mudar`}
                title="Mudar a presença"
                onClick={() => onChangePresence(attendance)}
              >
                {presence === 'came' ? <Check size={12} /> : <X size={12} />}
                {PRESENCE_LABELS[presence]}
                <Pencil size={10} />
              </PresenceTag>
            )}

            {canMark && !presence && (
              <>
                <IconAction
                  type="button"
                  $tone="negative"
                  aria-label={`Faltou: ${person.name}`}
                  title="Faltou"
                  aria-pressed={presence === 'missed'}
                  onClick={() => onMark(attendance, 'missed')}
                >
                  <X size={16} />
                </IconAction>
                <IconAction
                  type="button"
                  $tone="positive"
                  aria-label={`Veio: ${person.name}`}
                  title="Veio"
                  aria-pressed={presence === 'came'}
                  onClick={() => onMark(attendance, 'came')}
                >
                  <Check size={16} />
                </IconAction>
              </>
            )}
          </RowActions>
        ) : (
          <ListStatusCell>
            <StatusPill person={person} compact />
          </ListStatusCell>
        )}

        <ListChevron label={`Abrir perfil de ${person.name}`} onClick={openProfile} />
      </ListItemRow>
    </ListItem>
  );
}
