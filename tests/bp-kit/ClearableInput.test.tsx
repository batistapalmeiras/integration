// React
import { useState } from 'react';
import { useForm } from 'react-hook-form';
// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchInput, TextInput } from 'bp-kit';
// Local
import { renderScreen } from '../support/render';

let submitted = '';

function NameField({ initial = '', type }: { initial?: string; type?: 'password' }) {
  const { control, watch } = useForm<{ name: string }>({ defaultValues: { name: initial } });
  submitted = watch('name');
  return <TextInput label="Nome" control={control} name="name" type={type} />;
}

function Search({ initial = '' }: { initial?: string }) {
  const [value, setValue] = useState(initial);
  return <SearchInput value={value} onChange={setValue} placeholder="Buscar" />;
}

describe('TextInput clear button', () => {
  it('shows only when there is something to clear', async () => {
    const user = userEvent.setup();
    renderScreen(<NameField />);

    expect(screen.queryByRole('button', { name: 'Limpar' })).not.toBeInTheDocument();
    await user.type(screen.getByRole('textbox'), 'Ana');
    expect(screen.getByRole('button', { name: 'Limpar' })).toBeInTheDocument();
  });

  it('empties the field and keeps the cursor in it', async () => {
    const user = userEvent.setup();
    renderScreen(<NameField initial="Ana Souza" />);

    await user.click(screen.getByRole('button', { name: 'Limpar' }));

    expect(screen.getByRole('textbox')).toHaveValue('');
    expect(submitted).toBe('');
    expect(screen.getByRole('textbox')).toHaveFocus();
    expect(screen.queryByRole('button', { name: 'Limpar' })).not.toBeInTheDocument();
  });

  it('is not offered on a password field', () => {
    renderScreen(<NameField initial="segredo" type="password" />);

    expect(screen.queryByRole('button', { name: 'Limpar' })).not.toBeInTheDocument();
  });
});

describe('SearchInput clear button', () => {
  it('empties the search and keeps the cursor in it', async () => {
    const user = userEvent.setup();
    renderScreen(<Search initial="maria" />);

    await user.click(screen.getByRole('button', { name: 'Limpar' }));

    expect(screen.getByPlaceholderText('Buscar')).toHaveValue('');
    expect(screen.getByPlaceholderText('Buscar')).toHaveFocus();
  });

  it('is hidden while the search is empty', () => {
    renderScreen(<Search />);

    expect(screen.queryByRole('button', { name: 'Limpar' })).not.toBeInTheDocument();
  });
});
