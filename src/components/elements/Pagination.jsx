/* eslint-disable react/prop-types */
import { useLanguage } from "../../context/LanguageContext";

function Pagination({
  currentPage,
  onPageChange,
  totalItems,
  itemsPerPage,
}) {
  const { t, formatNumber } = useLanguage();
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const page = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));
  const startItem = totalItems === 0 ? 0 : (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);
  let pages;

  if (totalPages <= 7) {
    pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  } else if (page <= 4) {
    pages = [1, 2, 3, 4, 5, "ellipsis-end", totalPages];
  } else if (page >= totalPages - 3) {
    pages = [
      1,
      "ellipsis-start",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  } else {
    pages = [
      1,
      "ellipsis-start",
      page - 1,
      page,
      page + 1,
      "ellipsis-end",
      totalPages,
    ];
  }

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800 sm:flex-row">
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {t("pagination.range", {
          start: startItem,
          end: endItem,
          total: totalItems,
        })}
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={page <= 1 || totalPages === 0}
          onClick={() => onPageChange(page - 1)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {t("pagination.previous")}
        </button>
        {pages.map((item) =>
          typeof item === "string" ? (
            <span
              key={item}
              aria-hidden="true"
              className="px-1 text-slate-400 dark:text-slate-500"
            >
              ...
            </span>
          ) : (
            <button
              type="button"
              key={item}
              onClick={() => onPageChange(item)}
              aria-current={page === item ? "page" : undefined}
              className={`h-9 min-w-9 rounded-xl px-2 text-sm font-medium transition ${
                page === item
                  ? "bg-sky-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {formatNumber(item)}
            </button>
          ),
        )}
        <button
          type="button"
          disabled={page >= totalPages || totalPages === 0}
          onClick={() => onPageChange(page + 1)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {t("pagination.next")}
        </button>
      </div>
    </div>
  );
}

export default Pagination;
