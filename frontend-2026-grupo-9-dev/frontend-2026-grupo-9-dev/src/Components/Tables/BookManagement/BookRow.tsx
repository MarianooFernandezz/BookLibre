import { type Book } from "@Domain/Book";

export function StateTag({ reserved }: { reserved: boolean }) {
  return reserved ?
      <span className="tag tag--lent">
        <span className="tag__dot" />
        Prestado
      </span>
    : <span className="tag tag--available">
        <span className="tag__dot" />
        Disponible
      </span>;
}

export function BookRow({
  book,
  clicks,
  onEdit,
  onDelete,
  canManage,
}: {
  book: Book;
  clicks: Map<string, number>;
  onEdit: (b: Book) => void;
  onDelete: (b: Book) => void;
  canManage: boolean;
}) {
  return (
    <tr>
      <td className="title-cell">
        <div className="book-wrap">
          <img
            className="book-cover"
            src={
              book.imgUrl ||
              "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=60&h=80&fit=crop"
            }
            alt={book.title}
          />
          <div>
            <span className="book-title">{book.title}</span>
            <span className="book-author">{book.author}</span>
            <span className="book-genre">{book.genre}</span>
          </div>
        </div>
      </td>
      <td className="text-center">
        <StateTag reserved={book.reserved} />
      </td>
      <td className="date-cell text-center">{book.addedDate ?? "—"}</td>
      {canManage && (
        <td className="date-cell text-center">
          {(book.id ? clicks.get(book.id) : undefined) ?? "0"}
        </td>
      )}
      {canManage && (
        <td className="text-center">
          <button
            className="act-btn act-btn--edit"
            title="Editar"
            onClick={() => onEdit(book)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>

          <button
            className="act-btn act-btn--del"
            title="Eliminar"
            onClick={() => onDelete(book)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </td>
      )}
    </tr>
  );
}
