import { type Book } from "@Domain/Book";
import { useState } from "react";
import { BookRow } from "./BookRow";
import { type FilterTab } from "@Pages/Profile/Profile";

const PAGE_SIZE = 3;

export function BookManagementTable({
  books,
  clicks,
  onAddBook,
  onEditBook,
  onDeleteBook,
  canManage,
}: {
  books: Book[];
  clicks: Map<string, number>;
  onAddBook: () => void;
  onEditBook: (b: Book) => void;
  onDeleteBook: (b: Book) => void;
  canManage: boolean;
}) {
  const [activeTab, setActiveTab] = useState<FilterTab>("todos");
  const [page, setPage] = useState(0);

  const filtered = books.filter((b) =>
    activeTab === "todos" ? true
    : activeTab === "disponibles" ? !b.reserved
    : b.reserved,
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const slice = filtered.slice(
    safePage * PAGE_SIZE,
    (safePage + 1) * PAGE_SIZE,
  );

  const handleTab = (tab: FilterTab) => {
    setActiveTab(tab);
    setPage(0);
  };

  return (
    <div className="card main-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">Gestión de Mis Libros</h2>
        {canManage && (
          <button className="btn-add" onClick={onAddBook}>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Agregar Nuevo Libro
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="tabs">
        {(["todos", "disponibles", "prestados"] as FilterTab[]).map((tab) => (
          <button
            key={tab}
            className={`tab${activeTab === tab ? " tab--active" : ""}`}
            onClick={() => handleTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="tbl-wrap">
        <table className="book-table">
          <thead>
            <tr>
              <th>
                Título y Autor <button className="sort-btn">⇅</button>
              </th>
              <th style={{ textAlign: "center" }}>
                Disponible <button className="sort-btn">⇅</button>
              </th>
              <th style={{ textAlign: "center" }}>
                Agregado <button className="sort-btn">⇅</button>
              </th>
              {canManage && <th style={{ textAlign: "center" }}>Vistas</th>}
              {canManage && <th style={{ textAlign: "center" }}>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ?
              <tr>
                <td colSpan={4} className="tbl-empty">
                  No hay libros en esta categoría.
                </td>
              </tr>
            : slice.map((book) => (
                <BookRow
                  key={book.id ?? book.title}
                  book={book}
                  clicks={clicks}
                  onEdit={onEditBook}
                  onDelete={onDeleteBook}
                  canManage={canManage}
                />
              ))
            }
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <span className="pagination-info">
          {filtered.length === 0 ?
            "Sin resultados"
          : `Mostrando ${safePage * PAGE_SIZE + 1}–${Math.min(
              (safePage + 1) * PAGE_SIZE,
              filtered.length,
            )} de ${filtered.length} libros`
          }
        </span>
        <div className="pagination-btns">
          <button
            className="pg-btn"
            disabled={safePage === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            ‹
          </button>
          <button
            className="pg-btn"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
