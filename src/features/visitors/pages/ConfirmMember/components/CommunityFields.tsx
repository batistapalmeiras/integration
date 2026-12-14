// Libs
import { MultiSelect } from 'bp-kit';
import { Control, Controller } from 'react-hook-form';
// Local
import { GroupOption } from '../../../../../shared/domain/communityGroups';
import { CommunityDeclines } from '../../../../../shared/domain/membership';
import { Hint } from '../../../components/Hint';
import { FieldStack } from '../../../../../shared/components/FormLayout';
import { CommunityFormValues } from '../../../model/schemas';

interface ICommunityFieldsProps {
  control: Control<CommunityFormValues>;
  declines: CommunityDeclines;
  smallGroups: GroupOption[];
  ministries: GroupOption[];
}

const toOptions = (groups: GroupOption[]) => groups.map((g) => ({ value: g.id, label: g.name }));

export function CommunityFields({ control, declines, smallGroups, ministries }: ICommunityFieldsProps) {
  return (
    <>
      <FieldStack>
        <Controller
          control={control}
          name="smallGroupIds"
          render={({ field, fieldState }) => (
            <MultiSelect
              label="Pequenos Grupos"
              options={toOptions(smallGroups)}
              value={field.value}
              onChange={field.onChange}
              emptyText="Nenhum por enquanto"
              placeholder="Buscar pelo Pequeno Grupo…"
              error={fieldState.error?.message}
            />
          )}
        />
        {declines.smallGroup && <Hint>Na ficha, a pessoa disse que não quer participar de um PG neste momento.</Hint>}
      </FieldStack>
      <FieldStack>
        <Controller
          control={control}
          name="ministryIds"
          render={({ field, fieldState }) => (
            <MultiSelect
              label="Ministérios"
              options={toOptions(ministries)}
              value={field.value}
              onChange={field.onChange}
              emptyText="Nenhum por enquanto"
              placeholder="Buscar pelo Ministério…"
              error={fieldState.error?.message}
            />
          )}
        />
      </FieldStack>
    </>
  );
}
