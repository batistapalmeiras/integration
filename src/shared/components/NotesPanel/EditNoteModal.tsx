// React
import { useState } from 'react';
// Libs
import { Button, ModalActions, ModalTitle, RawTextarea, useToast } from 'bp-kit';
import { Save } from 'lucide-react';
// Local
import { errorMessage } from '../../lib/queryCache';
import { PersonNote } from '../../domain/personNotes';
import { updatePersonNote } from '../../repositories/personNotes';

interface IEditNoteModalProps {
  note: PersonNote;
  onSaved: () => Promise<void>;
  close: () => void;
}

export function EditNoteModal({ note, onSaved, close }: IEditNoteModalProps) {
  const { show: showToast, toast } = useToast();
  const [draft, setDraft] = useState(note.body);
  const [saving, setSaving] = useState(false);
  const unchanged = draft.trim() === note.body.trim();

  const save = async () => {
    setSaving(true);
    try {
      await updatePersonNote(note.id, draft);
      await onSaved();
      close();
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível salvar.');
      setSaving(false);
    }
  };

  return (
    <>
      <ModalTitle onClose={close}>Editar anotação</ModalTitle>
      <RawTextarea label="Anotação" rows={4} value={draft} autoFocus onChange={(event) => setDraft(event.target.value)} />
      <ModalActions>
        <Button
          type="button"
          variant="primary"
          loading={saving}
          disabled={unchanged || draft.trim() === ''}
          onClick={save}
        >
          <Save size={16} />
          Salvar
        </Button>
      </ModalActions>
      {toast}
    </>
  );
}
