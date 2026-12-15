import "./Pagination.css";

const Pagination = ({
  minPage,
  maxPage,
  currentPage,
  previousPage,
  nextPage,
  onFirstPageClick,
  onPreviousPageClick,
  onNextPageClick,
  onLastPageClick,
}) => (
  <nav
    data-testid="pagination"
    className="library-pagination-wrap"
    aria-label="Pagination"
  >
    <ul className="pagination library-pagination">
      {minPage !== currentPage - 1 && minPage !== currentPage && (
        <li className="page-item">
          <button
            type="button"
            className="page-link pagination-edge"
            aria-label="Go to first page"
            onClick={onFirstPageClick}
          >
            <span className="pagination-edge-icon" aria-hidden="true">«</span>
            <span className="pagination-edge-label">First</span>
          </button>
        </li>
      )}
      {previousPage !== null && (
        <li className="page-item">
          <button
            type="button"
            className="page-link pagination-neighbor"
            aria-label={`Go to page ${currentPage - 1}`}
            onClick={onPreviousPageClick}
          >
            <span aria-hidden="true">‹</span>
            <span>{currentPage - 1}</span>
          </button>
        </li>
      )}
      <li className="page-item active" aria-current="page">
        <span className="page-link pagination-current" aria-label={`Page ${currentPage}`}>
          {currentPage}
        </span>
      </li>
      {nextPage !== null && (
        <li className="page-item">
          <button
            type="button"
            className="page-link pagination-neighbor"
            aria-label={`Go to page ${currentPage + 1}`}
            onClick={onNextPageClick}
          >
            <span>{currentPage + 1}</span>
            <span aria-hidden="true">›</span>
          </button>
        </li>
      )}
      {currentPage !== maxPage && currentPage + 1 !== maxPage && (
        <li className="page-item">
          <button
            type="button"
            className="page-link pagination-edge"
            aria-label="Go to last page"
            onClick={onLastPageClick}
          >
            <span className="pagination-edge-label">Last</span>
            <span className="pagination-edge-icon" aria-hidden="true">»</span>
          </button>
        </li>
      )}
    </ul>
  </nav>
);

export default Pagination;
