// React
import { useNavigate, useParams } from 'react-router-dom';
// Libs
import { Button, Empty, useModal } from 'bp-kit';
import { Trash2 } from 'lucide-react';
// Components
import { ConfirmDialog } from '../../../components/ConfirmDialog';
import { PageHeader } from '../../../components/PageHeader';
// Local
import { AppRoute } from '../../../routes/paths';
import { StoreItemForm } from '../components/StoreItemForm';
import { useStoreItemsCtx } from '../hooks/StoreItemsProvider';

export function EditStoreItemPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { items, updateItem, removeItem } = useStoreItemsCtx();
  const { open, close, modal } = useModal('dialog');

  const item = items.find((i) => i.id === id);

  if (!item)
    return <Empty title="Item não encontrado" description="Ele pode ter sido removido. Volte para a lista da Loja." />;

  const confirmRemove = () =>
    open(
      <ConfirmDialog
        title={`Remover ${item.name}?`}
        message="Essa ação não pode ser desfeita."
        confirmLabel="Remover"
        icon={<Trash2 size={16} />}
        onConfirm={() => {
          removeItem(item.id);
          close();
          navigate(AppRoute.Store);
        }}
        onClose={close}
      />,
    );

  return (
    <div>
      <PageHeader
        title="Editar item"
        subtitle={item.name}
        back
        action={
          <Button variant="danger" onClick={confirmRemove}>
            <Trash2 size={16} />
            Remover
          </Button>
        }
      />

      <StoreItemForm
        item={item}
        onSubmit={(values) => {
          updateItem(item.id, values);
          navigate(AppRoute.Store);
        }}
      />

      {modal}
    </div>
  );
}
