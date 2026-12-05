// React
import { Route, Routes } from 'react-router-dom';
// Local
import { FormDetailPage } from './pages/FormDetail';
import { FormEditorPage } from './pages/FormEditor';
import { FormTypeEditorPage } from './pages/FormTypeEditor';
import { FormTypesPage } from './pages/FormTypes';
import { FormsPage } from './pages/Forms';

export function FormsRoutes() {
  return (
    <Routes>
      <Route index element={<FormsPage />} />
      <Route path="novo" element={<FormEditorPage />} />
      <Route path="tipos" element={<FormTypesPage />} />
      <Route path="tipos/novo" element={<FormTypeEditorPage />} />
      <Route path="tipos/:typeId" element={<FormTypeEditorPage />} />
      <Route path=":slug" element={<FormDetailPage />} />
      <Route path=":slug/editar" element={<FormEditorPage />} />
    </Routes>
  );
}
