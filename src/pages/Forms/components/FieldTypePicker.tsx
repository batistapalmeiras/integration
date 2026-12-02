// Libs
import { ModalTitle } from 'bp-kit';
// Local
import { FIELD_TYPES } from '../domain';
import { Tile, TileGrid, TileHint, TileTitle } from '../styles';
import { FieldType } from '../types';
import { FIELD_TYPE_ICONS } from './fieldTypeIcons';

interface Props {
  onPick: (type: FieldType) => void;
  onClose: () => void;
}

export function FieldTypePicker({ onPick, onClose }: Props) {
  return (
    <>
      <ModalTitle onClose={onClose}>Que tipo de pergunta?</ModalTitle>
      <TileGrid>
        {FIELD_TYPES.map(({ type, label, hint }) => {
          const Icon = FIELD_TYPE_ICONS[type];
          return (
            <Tile key={type} type="button" onClick={() => onPick(type)}>
              <Icon size={20} />
              <TileTitle>{label}</TileTitle>
              <TileHint>{hint}</TileHint>
            </Tile>
          );
        })}
      </TileGrid>
    </>
  );
}
