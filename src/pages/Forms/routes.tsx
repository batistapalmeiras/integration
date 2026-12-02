// React
import { Route, Routes } from 'react-router-dom';
// Local
import { FormDetailPage } from './Detail';
import { FormEditorPage } from './Editor';
import { FormTypeEditorPage } from './FormTypes/Editor';
import { FormTypesPage } from './FormTypes';
import { FormsPage } from '.';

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
