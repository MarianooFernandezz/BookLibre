import { BookGrid } from "@Components/Grids/BookGrid/BookGrid";
import { type SortOption } from "@Domain/Book";
import "./Home.css";
import { useState, useEffect, useRef, useContext } from "react";
import { useOnInit } from "@Hooks/Hooks";
import { showError } from "@Utils/Error";
import { bookService } from "@Service/Book.service";
import { type Book } from "@Domain/Book";
import BookFilter from "@Components/Cards/FilterCard/FilterCard";
import { type BookFilter as BookFilterType } from "@Domain/Book";
import { Search } from "@Components/Cards/Search/Search";
import { usePageSize } from "./HomeUtils";
import { AuthContext } from "@Context/AuthContext";
import { FadersHorizontalIcon } from "@phosphor-icons/react";
import dayjs from "dayjs";

export const useAuth = () => useContext(AuthContext);

const defaultFilter: BookFilterType = {
  genres: [],
  pageRange: { min: 50, max: 1200 },
  dateRange: {
    from: dayjs(),
    until: dayjs(),
  },
  isbn: "",
  owner: "",
};

type ViewMode = "popular" | "search";

export const Home = () => {
  const { userId } = useAuth();
  const { containerRef, pageSize } = usePageSize();
  const [books, setBooks] = useState<Book[]>([]);
  const [bookName, setBookName] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<BookFilterType>(defaultFilter);
  const isFirstRender = useRef(true);
  const prevPageSize = useRef(pageSize);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>("title");
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("popular");
  // En mobile/tablet el sidebar de filtros arranca oculto y se abre con un botón.
  const [showFilters, setShowFilters] = useState(false);

  const fetchPopular = async () => {
    try {
      if (!userId) return;

      const popular = await bookService.getPopular(Number(userId));
      setBooks(popular);
      setTotalPages(0);
      setCurrentPage(0);
      setViewMode("popular");
    } catch {
      // endpoint aún no disponible, no mostrar error al usuario
    }
  };

  const fetchBooks = async (
    page: number,
    filter?: BookFilterType,
    sort?: SortOption,
  ) => {
    try {
      const result = await bookService.search(
        Number(userId),
        bookName,
        page,
        pageSize,
        sort ?? sortBy,
        filter,
      );
      setBooks(result.books);
      setTotalPages(result.totalPages);
      setCurrentPage(page);
      setViewMode("search");
    } catch (err) {
      showError(err);
    }
  };

  useOnInit(() => {
    fetchPopular();
  });

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (pageSize === prevPageSize.current || pageSize === 0) return;

    prevPageSize.current = pageSize;

    const controller = new AbortController();
    if (viewMode === "popular") {
      fetchPopular();
    } else {
      fetchBooks(0, activeFilter, sortBy);
    }
    return () => controller.abort();
  }, [pageSize]);

  const handleSearch = () => {
    setCurrentPage(0);
    fetchBooks(0, activeFilter, sortBy);
  };

  const handleApplyFilter = (filter: BookFilterType) => {
    setActiveFilter(filter);
    setIsFilterActive(true);
    fetchBooks(0, filter, sortBy);
    setShowFilters(false); // en mobile, cerrar el panel al aplicar
  };

  const handleClearFilter = () => {
    setActiveFilter(defaultFilter);
    setIsFilterActive(false);
    fetchBooks(0, defaultFilter, sortBy);
  };

  const handlePageChange = (page: number) => {
    fetchBooks(page, activeFilter, sortBy);
  };

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
    fetchBooks(0, activeFilter, sort);
  };

  return (
    <div className="main-container">
      <aside
        className={`${showFilters ? "block" : "hidden"} lg:block lg:sticky lg:top-16 lg:h-[calc(100vh-65px)] lg:overflow-y-auto no-scrollbar shrink-0 self-start`}
      >
        <BookFilter
          onApply={handleApplyFilter}
          onClear={handleClearFilter}
          isActive={isFilterActive}
        />
      </aside>

      <div className="book-search-container w-full p-4 sm:p-6 lg:p-10">
        {/* Botón para abrir/cerrar filtros: solo mobile/tablet */}
        <button
          onClick={() => setShowFilters((v) => !v)}
          className="lg:hidden mb-4 flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors"
        >
          <FadersHorizontalIcon size={18} />
          {showFilters ? "Ocultar filtros" : "Filtros"}
        </button>

        <Search
          bookName={bookName}
          onBookNameChange={setBookName}
          onSearch={handleSearch}
        />

        <BookGrid
          ref={containerRef}
          books={books}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          title={
            viewMode === "popular" ? "Libros Populares" : (
              "Resultados de búsqueda"
            )
          }
          showControls={viewMode === "search"}
          dateFrom={activeFilter.dateRange.from?.format("YYYY-MM-DD")}
          dateUntil={activeFilter.dateRange.until?.format("YYYY-MM-DD")}
        />
      </div>
    </div>
  );
};
