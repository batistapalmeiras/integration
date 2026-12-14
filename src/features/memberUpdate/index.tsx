// React
import { useState } from 'react';
// Components
import { PublicPage } from '../../shared/components/PublicPage';
// Local
import { SavedMemberData } from '../../shared/domain/memberUpdate';
import { AlreadyUpdated } from './components/AlreadyUpdated';
import { CpfStep } from './components/CpfStep';
import { UpdateDone } from './components/UpdateDone';
import { UpdateForm } from './components/UpdateForm';
import { prefilledValues } from './model/form';
import { memberUpdateProgress } from './services/progress';

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export function MemberUpdatePage() {
  const [session, setSession] = useState(() => memberUpdateProgress.load());
  const [done, setDone] = useState<'sent' | 'already' | null>(null);

  const start = (cpf: string, saved: SavedMemberData) => {
    setSession({ cpf, confirmed: saved.confirmed, step: 0, values: prefilledValues(cpf, saved) });
    scrollToTop();
  };

  const leave = () => {
    memberUpdateProgress.clear();
    setSession(null);
    scrollToTop();
  };

  const finish = () => {
    memberUpdateProgress.clear();
    setSession(null);
    setDone('sent');
    scrollToTop();
  };

  if (done) {
    return (
      <PublicPage title="Atualização cadastral">{done === 'sent' ? <UpdateDone /> : <AlreadyUpdated />}</PublicPage>
    );
  }

  if (session) return <UpdateForm session={session} onLeave={leave} onSent={finish} />;

  return (
    <PublicPage title="Atualização cadastral">
      <CpfStep onFound={start} onAlreadyUpdated={() => setDone('already')} />
    </PublicPage>
  );
}
