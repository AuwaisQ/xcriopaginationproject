import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  theme = 'minimal',
  btnRadius = '12px',
  btnGap = '8px',
}) => {
  // Safe bounds check
  const activePage = Math.max(1, Math.min(currentPage, totalPages));

  // Advanced pagination logic: computes which page numbers to display with smart ellipsis
  const getPageRange = () => {
    const range = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        range.push(i);
      }
    } else {
      const leftSiblingIndex = Math.max(activePage - 1, 1);
      const rightSiblingIndex = Math.min(activePage + 1, totalPages);

      const showLeftEllipsis = leftSiblingIndex > 2;
      const showRightEllipsis = rightSiblingIndex < totalPages - 1;

      if (!showLeftEllipsis && showRightEllipsis) {
        // Near start
        for (let i = 1; i <= 5; i++) {
          range.push(i);
        }
        range.push('...');
        range.push(totalPages);
      } else if (showLeftEllipsis && !showRightEllipsis) {
        // Near end
        range.push(1);
        range.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          range.push(i);
        }
      } else if (showLeftEllipsis && showRightEllipsis) {
        // Middle
        range.push(1);
        range.push('...');
        range.push(activePage - 1);
        range.push(activePage);
        range.push(activePage + 1);
        range.push('...');
        range.push(totalPages);
      }
    }
    return range;
  };

  const pages = getPageRange();

  // Create custom inline styles injecting parameters as local CSS variables
  const containerStyle = {
    '--radius-btn': btnRadius,
    gap: btnGap,
  };

  return (
    <div 
      className={`dynamic-pagination-outer theme-${theme}`} 
      style={containerStyle}
      aria-label="Pagination Navigation"
    >
      {/* First Page Button */}
      <button
        onClick={() => onPageChange(1)}
        disabled={activePage === 1}
        className="pag-btn"
        title="First Page"
        aria-label="Go to first page"
      >
        <ChevronsLeft size={16} />
      </button>

      {/* Previous Page Button */}
      <button
        onClick={() => onPageChange(activePage - 1)}
        disabled={activePage === 1}
        className="pag-btn"
        title="Previous Page"
        aria-label="Go to previous page"
      >
        <ChevronLeft size={16} />
      </button>

      {/* Page Numbers */}
      {pages.map((page, index) => {
        if (page === '...') {
          return (
            <span key={`ellipsis-${index}`} className="pag-dots" aria-hidden="true">
              ...
            </span>
          );
        }

        return (
          <button
            key={`page-${page}`}
            onClick={() => onPageChange(page)}
            className={`pag-btn ${activePage === page ? 'active' : ''}`}
            aria-current={activePage === page ? 'page' : undefined}
            aria-label={`Go to page ${page}`}
          >
            {page}
          </button>
        );
      })}

      {/* Next Page Button */}
      <button
        onClick={() => onPageChange(activePage + 1)}
        disabled={activePage === totalPages}
        className="pag-btn"
        title="Next Page"
        aria-label="Go to next page"
      >
        <ChevronRight size={16} />
      </button>

      {/* Last Page Button */}
      <button
        onClick={() => onPageChange(totalPages)}
        disabled={activePage === totalPages}
        className="pag-btn"
        title="Last Page"
        aria-label="Go to last page"
      >
        <ChevronsRight size={16} />
      </button>
    </div>
  );
};
