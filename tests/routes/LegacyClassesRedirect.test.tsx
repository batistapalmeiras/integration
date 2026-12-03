// React
import { Route, Routes, useLocation } from 'react-router-dom';
// Libs
import { screen } from '@testing-library/react';
// Local
import { LEGACY_CLASSES_PATH, LegacyClassesRedirect } from '../../src/routes/LegacyClassesRedirect';
import { renderScreen } from '../support/render';

function CurrentPath() {
  const { pathname, search } = useLocation();
  return <p>{`${pathname}${search}`}</p>;
}

function renderAt(route: string) {
  renderScreen(
    <Routes>
      <Route path={`${LEGACY_CLASSES_PATH}/*`} element={<LegacyClassesRedirect />} />
      <Route path="*" element={<CurrentPath />} />
    </Routes>,
    { route },
  );
}

describe('LegacyClassesRedirect', () => {
  it('sends the old classes page to the new one', () => {
    renderAt('/turma');

    expect(screen.getByText('/turmas')).toBeInTheDocument();
  });

  it('keeps the token of makeup links already sent', () => {
    renderAt('/turma/reposicao/abc-123?x=1');

    expect(screen.getByText('/turmas/reposicao/abc-123?x=1')).toBeInTheDocument();
  });
});
