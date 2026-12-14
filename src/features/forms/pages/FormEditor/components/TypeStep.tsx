// Components
import { PanelTitle } from '../../../../../shared/components/Panel';
// Local
import { EditorMain, SectionHeading, SectionHint, Tile, TileGrid, TileHint, TileTitle } from '../../../styles/index';
import { FormType } from '../../../model/types';

interface ITypeStepProps {
  types: FormType[];
  onPick: (type: FormType) => void;
}

export function TypeStep({ types, onPick }: ITypeStepProps) {
  return (
    <EditorMain>
      <SectionHeading>
        <PanelTitle>Que tipo de formulário você quer criar?</PanelTitle>
        <SectionHint>O tipo já traz as perguntas e as regras certas.</SectionHint>
      </SectionHeading>
      <TileGrid>
        {types.map((type) => (
          <Tile key={type.id} type="button" onClick={() => onPick(type)}>
            <TileTitle>{type.name}</TileTitle>
            <TileHint>{type.withSpots ? 'Com vagas e lista de espera' : 'Sem limite de vagas'}</TileHint>
          </Tile>
        ))}
      </TileGrid>
    </EditorMain>
  );
}
