import { type FC, useMemo } from "react";
import styles from "./Pagination.module.css";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisiblePages?: number;
  className?: string;
};

export const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = true,
  showPrevNext = true,
  maxVisiblePages = 5,
  className = "",
}) => {
  const visiblePages = useMemo(() => {
    const pages: (number | string)[] = [];

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const half = Math.floor(maxVisiblePages / 2);
      let start = Math.max(1, currentPage - half);
      let end = Math.min(totalPages, start + maxVisiblePages - 1);

      // Adjust start if we're near the end
      if (end - start + 1 < maxVisiblePages) {
        start = Math.max(1, end - maxVisiblePages + 1);
      }

      // Add first page and ellipsis if needed
      if (start > 1) {
        pages.push(1);
        if (start > 2) {
          pages.push("...");
        }
      }

      // Add visible pages
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // Add ellipsis and last page if needed
      if (end < totalPages) {
        if (end < totalPages - 1) {
          pages.push("...");
        }
        pages.push(totalPages);
      }
    }

    return pages;
  }, [currentPage, totalPages, maxVisiblePages]);

  const handlePageClick = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleFirst = () => {
    onPageChange(1);
  };

  const handleLast = () => {
    onPageChange(totalPages);
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      className={`${styles.pagination} ${className}`}
      aria-label="Pagination"
    >
      <ul className={styles.paginationList}>
        {showFirstLast && (
          <li>
            <button
              className={`${styles.pageButton} ${styles.firstButton}`}
              onClick={handleFirst}
              disabled={currentPage === 1}
              aria-label="Go to first page"
            >
              ««
            </button>
          </li>
        )}

        {showPrevNext && (
          <li>
            <button
              className={`${styles.pageButton} ${styles.prevButton}`}
              onClick={handlePrevious}
              disabled={currentPage === 1}
              aria-label="Go to previous page"
            >
              «
            </button>
          </li>
        )}

        {visiblePages.map((page, index) => (
          <li key={index}>
            {page === "..." ? (
              <span className={styles.ellipsis}>...</span>
            ) : (
              <button
                className={`${styles.pageButton} ${
                  page === currentPage ? styles.active : ""
                }`}
                onClick={() => handlePageClick(page as number)}
                aria-label={`Go to page ${page}`}
                aria-current={page === currentPage ? "page" : undefined}
              >
                {page}
              </button>
            )}
          </li>
        ))}

        {showPrevNext && (
          <li>
            <button
              className={`${styles.pageButton} ${styles.nextButton}`}
              onClick={handleNext}
              disabled={currentPage === totalPages}
              aria-label="Go to next page"
            >
              »
            </button>
          </li>
        )}

        {showFirstLast && (
          <li>
            <button
              className={`${styles.pageButton} ${styles.lastButton}`}
              onClick={handleLast}
              disabled={currentPage === totalPages}
              aria-label="Go to last page"
            >
              »»
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};
