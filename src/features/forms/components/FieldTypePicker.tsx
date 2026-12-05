// Libs
import { ModalTitle } from 'bp-kit';
// Local
import { FIELD_TYPES } from '../model/constants';
import { Tile, TileGrid, TileHint, TileTitle } from '../styles/index';
import { FieldType } from '../model/types';
import { FIELD_TYPE_ICONS } from './fieldTypeIcons';

interface IFieldTypePickerProps {
  onPick: (type: FieldType) => void;
  onClose: () => void;
}

export function FieldTypePicker({ onPick, onClose }: IFieldTypePickerProps) {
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
