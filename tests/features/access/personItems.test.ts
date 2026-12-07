// Local
import { personItems } from '../../../src/features/access/model/recordSections';

describe('person side menu', () => {
  it('shows only the record and the access by default', () => {
    expect(personItems('/membros/1').map((item) => item.label)).toEqual(['Cadastro', 'Acesso']);
  });

  it('adds the integration between them when asked', () => {
    const items = personItems('/membros/1', { integration: true });

    expect(items.map((item) => item.path)).toEqual(['/membros/1', '/membros/1/integracao', '/membros/1/acesso']);
  });
});
