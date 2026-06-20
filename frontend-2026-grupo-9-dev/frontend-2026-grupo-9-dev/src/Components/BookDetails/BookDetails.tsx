import { ItemDetail } from "@Components/ItemDetail/ItemDetail";
import { DetailCard } from "@Components/Cards/DetailCard/DetailCard";
import { type BookDetailDTO } from "@Domain/Book";
import { formatBookState, getBookStateColors } from "@Utils/bookState";
import { getGenreColors } from "@Utils/genreColors";
import { getBookTypeColors } from "@Utils/bookTypeColors";

export function BookDetails({ book, totalCalculado }: { book: BookDetailDTO, totalCalculado: number }) {
  const stateColors = getBookStateColors(book.state);
  const genreColors = getGenreColors(book.genre);
  const typeColors = getBookTypeColors(book.type);
  return (
    <DetailCard className="mb-10">
      <h3 className="font-bold text-gray-800 mb-6">Detalles del Libro</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
        <ItemDetail
          label="Tipo"
          value={
            <span
              className="px-2 py-1 rounded text-xs font-semibold"
              style={{ background: typeColors.bg, color: typeColors.text }}
            >
              {book.type}
            </span>
          }
        />
        <div className="md:col-start-4">
          <ItemDetail
            label="Bibliokarmas"
            value={
              <span className="bg-green-100 text-green-600 font-bold text-base px-6 py-2">
                +{totalCalculado}
              </span>
            }
          />
        </div>
        <ItemDetail
          label="Género"
          value={
            <span
              className="px-2 py-1 rounded text-xs font-semibold"
              style={{ background: genreColors.bg, color: genreColors.text }}
            >
              {book.genre}
            </span>
          }
        />
        <ItemDetail label="Páginas" value={book.totalPages.toString()} />
        <ItemDetail label="Idioma" value={book.language} />
        <ItemDetail label="Editorial" value={book.editorial} />
        <ItemDetail label="ISBN-13" value={book.isbn} />
        <ItemDetail label="Publicado" value={book.publicationDate} />
        <ItemDetail
          label="Estado"
          value={
            <span
              className="px-2 py-1 rounded text-xs font-semibold"
              style={{ background: stateColors.bg, color: stateColors.text }}
            >
              {formatBookState(book.state)}
            </span>
          }
        />
        <ItemDetail label="Ranking" value={book.ranking.toFixed(1)} />
      </div>
    </DetailCard>
  );
}
