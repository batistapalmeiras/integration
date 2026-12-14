// React
import { useState } from 'react';
// Libs
import { Button, Empty, BottomSheet, SearchInput, Skeleton, text } from 'bp-kit';
import { ArrowUpDown } from 'lucide-react';
// Components
import { PageHeader } from '../../../../shared/components/PageHeader';
import { PeopleCount } from '../../../../shared/components/PeopleCount';
// Local
import { ARCHIVED_SORT_OPTIONS } from '../../model/constants';
import { useArchivedVisitorList } from '../../hooks/useArchivedVisitorList';
import { VisitorList } from '../../components/VisitorList';
import { SortRow } from './styles';

export function ArchivedVisitorsPage() {
  const { rows, totalCount, loading, error, page, totalPages, setPage, search, setSearch, sort, setSort, hasFilter } =
    useArchivedVisitorList();

  const [sorting, setSorting] = useState(false);

  return (
    <div>
      <PageHeader title="Arquivados" back />

      {loading && <Skeleton $h="240px" />}

      {!loading && error && <Empty title={text.feedback.loadError} description={error} />}

      {!loading && !error && (
        <SortRow>
          <SearchInput size="sm" value={search} onChange={setSearch} placeholder="Buscar por nome ou telefone…" />
          <Button variant="secondary" size="sm" onClick={() => setSorting(true)}>
            <ArrowUpDown size={16} />
            Ordenar
          </Button>
        </SortRow>
      )}

      {!loading && !error && <PeopleCount count={totalCount} />}

      {!loading && !error && rows.length === 0 && (
        <Empty
          title="Nenhum visitante arquivado"
          description={hasFilter ? 'Nenhum visitante encontrado para a busca.' : ''}
        />
      )}

      {!loading && !error && rows.length > 0 && (
        <VisitorList rows={rows} page={page} totalPages={totalPages} onPageChange={setPage} />
      )}

      {sorting && (
        <BottomSheet
          title="Ordenar por"
          options={ARCHIVED_SORT_OPTIONS}
          value={sort}
          onChange={setSort}
          onClose={() => setSorting(false)}
        />
      )}
    </div>
  );
}
