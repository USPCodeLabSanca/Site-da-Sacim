type PaginationItem = number | "start-ellipsis" | "end-ellipsis";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
};

function getPaginationItems(
  currentPage: number,
  totalPages: number,
  siblingCount: number,
): PaginationItem[] {
  const pageCountToShow = siblingCount * 2 + 5;

  if (totalPages <= pageCountToShow) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const firstSiblingPage = Math.max(currentPage - siblingCount, 1);
  const lastSiblingPage = Math.min(currentPage + siblingCount, totalPages);
  const showStartEllipsis = firstSiblingPage > 2;
  const showEndEllipsis = lastSiblingPage < totalPages - 1;

  if (!showStartEllipsis && showEndEllipsis) {
    const lastVisiblePage = siblingCount * 2 + 3;
    return [
      ...Array.from({ length: lastVisiblePage }, (_, index) => index + 1),
      "end-ellipsis",
      totalPages,
    ];
  }

  if (showStartEllipsis && !showEndEllipsis) {
    const firstVisiblePage = totalPages - (siblingCount * 2 + 2);
    return [
      1,
      "start-ellipsis",
      ...Array.from(
        { length: totalPages - firstVisiblePage + 1 },
        (_, index) => firstVisiblePage + index,
      ),
    ];
  }

  return [
    1,
    "start-ellipsis",
    ...Array.from(
      { length: lastSiblingPage - firstSiblingPage + 1 },
      (_, index) => firstSiblingPage + index,
    ),
    "end-ellipsis",
    totalPages,
  ];
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages < 1) {
    return null;
  }

  const page = Math.min(Math.max(Math.floor(currentPage), 1), totalPages);
  const siblings = Math.max(Math.floor(siblingCount), 0);
  const items = getPaginationItems(page, totalPages, siblings);

  const buttonClass =
    "grid size-11 place-items-center bg-[#d9d9d9] text-lg font-extrabold text-sacim-blue-dark transition-colors hover:bg-sacim-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark disabled:cursor-not-allowed disabled:bg-[#616161] disabled:text-sacim-blue-dark/70 disabled:hover:bg-[#616161]";
  const arrowButtonClass =
    "grid size-11 place-items-center bg-[#d9d9d9] text-sacim-blue-dark transition duration-200 hover:scale-110 hover:bg-sacim-yellow hover:text-sacim-blue-dark active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-blue-dark disabled:cursor-not-allowed disabled:bg-[#616161] disabled:opacity-100 disabled:hover:scale-100 disabled:hover:bg-[#616161] motion-reduce:transform-none motion-reduce:transition-none";

  return (
    <nav className="mt-8 flex justify-center" aria-label="Navegação de páginas">
      <ul className="flex items-center gap-3">
        <li>
          <button
            className={arrowButtonClass}
            type="button"
            aria-label="Página anterior"
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2Z" />
            </svg>
          </button>
        </li>

        {items.map((item) => (
          <li key={item}>
            {typeof item === "number" ? (
              <button
                className={`${buttonClass} ${
                  item === page ? "bg-sacim-yellow hover:bg-sacim-yellow" : ""
                }`}
                type="button"
                aria-label={`Página ${item}`}
                aria-current={item === page ? "page" : undefined}
                onClick={() => onPageChange(item)}
              >
                {item}
              </button>
            ) : (
              <span className="px-1 text-sacim-blue-dark" aria-hidden="true">
                …
              </span>
            )}
          </li>
        ))}

        <li>
          <button
            className={arrowButtonClass}
            type="button"
            aria-label="Próxima página"
            disabled={page === totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
              <path d="M12 4 10.59 5.41 16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8Z" />
            </svg>
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
