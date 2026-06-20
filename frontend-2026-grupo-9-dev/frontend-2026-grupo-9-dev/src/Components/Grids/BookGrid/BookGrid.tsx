import BookCard from "@Components/Cards/BookCard/BookCard";
import { type Book, type SortOption } from "@Domain/Book";
import { FormControl } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { forwardRef } from "react";

interface BookGridProps {
  books: Book[];
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  title?: string;
  showControls?: boolean;
  dateFrom?: string;
  dateUntil?: string;
}

const SORT_LABELS: Record<SortOption, string> = {
  title: "Título",
  author: "Autor",
  user: "Usuario",
};

const getPageNumbers = (
  currentPage: number,
  totalPages: number,
): (number | "...")[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i);
  }

  const pages: (number | "...")[] = [];
  pages.push(0);

  if (currentPage > 2) pages.push("...");

  const start = Math.max(1, currentPage - 1);
  const end = Math.min(totalPages - 2, currentPage + 1);
  for (let i = start; i <= end; i++) {
    if (i > 0 && i < totalPages - 1) pages.push(i);
  }

  if (currentPage < totalPages - 3) pages.push("...");
  if (totalPages > 1) pages.push(totalPages - 1);

  return pages;
};
export const BookGrid = forwardRef<HTMLDivElement, BookGridProps>(
  (
    { books, totalPages, currentPage, onPageChange, sortBy, onSortChange, title = "Libros Populares", showControls = true, dateFrom, dateUntil },
    ref,
  ) => {
    return (
      <div className="w-full">
        {/* Header */}
        <div className="flex items-end justify-between px-5 py-3 mb-1">
          <h2 className="text-xl font-semibold text-(--color-text-black)">
            {title}
          </h2>
          {showControls && (
            <div className="flex items-center gap-1 text-sm text-(--color-text-grey)">
              <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                <InputLabel
                  id="sort-label"
                  sx={{
                    fontFamily: "DM Sans, sans-serif",
                    color: "var(--color-text-grey-dark)",
                  }}
                >
                  Ordenar por
                </InputLabel>
                <Select
                  labelId="sort-label"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  label="Ordenar por"
                  sx={{
                    fontFamily: "DM Sans, sans-serif",
                    color: "var(--color-text-black)",
                  }}
                >
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                    <MenuItem
                      key={key}
                      value={key}
                      sx={{
                        fontFamily: "DM Sans, sans-serif",
                        color: "var(--color-text-grey-dark)",
                      }}
                    >
                      {SORT_LABELS[key]}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          )}
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid gap-5 p-5"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          }}
        >
          {books.length === 0 && (
            <div className="col-span-full flex items-center justify-center py-16 text-(--color-text-grey) text-sm">
              No hay libros disponibles.
            </div>
          )}
          {books.map((book, i) => (
            <BookCard
              key={i}
              id={book.id}
              imgUrl={book.imgUrl}
              genre={book.genre}
              title={book.title}
              author={book.author}
              isbn={book.isbn}
              language={book.language}
              type={book.type}
              condition={book.state}
              owner={book.owner}
              rating={book.rating}
              bibliokarmas={book.bibliokarmas}
              reserved={book.reserved}
              dateFrom={dateFrom}
              dateUntil={dateUntil}
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1 py-6">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 0}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-(--color-border-light-grey) text-(--color-text-grey) hover:bg-(--color-background-card) disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {getPageNumbers(currentPage, totalPages).map((p, idx) =>
              p === "..." ?
                <span
                  key={`ellipsis-${idx}`}
                  className="w-8 h-8 flex items-center justify-center text-(--color-text-grey) text-sm select-none"
                >
                  ...
                </span>
              : <button
                  key={p}
                  onClick={() => onPageChange(p as number)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    p === currentPage ?
                      "bg-(--color-button-blue) text-white"
                    : "text-(--color-text-grey) bg-(--color-background) hover:bg-(--color-background-blue)"
                  }`}
                >
                  {(p as number) + 1}
                </button>,
            )}

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages - 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-(--color-border-light-grey) text-(--color-text-grey) hover:bg-(--color-background-card) disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    );
  },
);
