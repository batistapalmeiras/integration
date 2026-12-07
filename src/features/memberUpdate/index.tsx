// React
import { useState } from 'react';
// Components
import { PublicPage } from '../../components/PublicPage';
// Local
import { SavedMemberData } from '../../domain/memberUpdate';
import { CpfStep } from './components/CpfStep';
import { UpdateDone } from './components/UpdateDone';
import { UpdateForm } from './components/UpdateForm';
import { prefilledValues } from './model/form';
import { memberUpdateProgress } from './services/progress';

const BAR_TITLE = 'Atualização cadastral';

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export function MemberUpdatePage() {
  const [session, setSession] = useState(() => memberUpdateProgress.load());
  const [sent, setSent] = useState(false);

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
    setSent(true);
    scrollToTop();
  };

  if (sent) {
    return (
      <PublicPage barTitle={BAR_TITLE} title="Atualização cadastral">
        <UpdateDone />
      </PublicPage>
    );
  }

  if (session) return <UpdateForm session={session} barTitle={BAR_TITLE} onLeave={leave} onSent={finish} />;

  return (
    <PublicPage barTitle={BAR_TITLE} title="Atualização cadastral">
      <CpfStep onFound={start} />
    </PublicPage>
  );
}
