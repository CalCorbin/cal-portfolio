import { useRouter, useSearchParams } from 'next/navigation';

import PageButton from './PageButton/PageButton';
import styles from './Pagination.module.css';

interface PaginationProps {
  page: number;
  pagination?: {
    total_pages: number;
    total: number;
  };
}

const ARTIC_API_MAX_PAGES = 83;

const Pagination = ({ page, pagination }: PaginationProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  if (!pagination || pagination.total_pages <= 1) return null;

  const totalPages = Math.min(pagination.total_pages, ARTIC_API_MAX_PAGES);

  const createPageHandler = (targetPage: number) => () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', targetPage.toString());
    router.push(`?${params.toString()}`);
  };

  const handlePrevPage = createPageHandler(page - 1);
  const handleNextPage = createPageHandler(page + 1);
  const handleFirstPage = createPageHandler(1);
  const handleLastPage = createPageHandler(totalPages);

  return (
    <nav aria-label="pagination">
      <div className={styles.pagination} role="navigation" aria-label="pages">
        <PageButton
          onClick={handlePrevPage}
          disabled={page === 1}
          ariaLabel="Previous page"
          isArrow
        >
          &larr;
        </PageButton>

        {page > 2 && <PageButton onClick={handleFirstPage}>1</PageButton>}

        {page > 3 && <span className={styles.ellipsis}>...</span>}

        {page > 1 && (
          <PageButton onClick={handlePrevPage}>{page - 1}</PageButton>
        )}

        <PageButton isActive ariaCurrent="page">
          {page}
        </PageButton>

        {page < totalPages && (
          <PageButton onClick={handleNextPage}>{page + 1}</PageButton>
        )}

        {page < totalPages - 2 && <span className={styles.ellipsis}>...</span>}

        {page < totalPages - 1 && (
          <PageButton onClick={handleLastPage}>{totalPages}</PageButton>
        )}

        <PageButton
          onClick={handleNextPage}
          disabled={page === totalPages}
          ariaLabel="Next page"
          isArrow
        >
          &rarr;
        </PageButton>
      </div>
      <div className={styles.paginationInfo}>
        Showing {page} of {totalPages} pages ({pagination.total} results)
      </div>
    </nav>
  );
};

export default Pagination;
