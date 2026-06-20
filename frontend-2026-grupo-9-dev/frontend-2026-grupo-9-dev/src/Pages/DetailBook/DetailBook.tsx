import { useEffect, useState, useContext, useRef } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { DetailCard } from "@Components/Cards/DetailCard/DetailCard";
import { ReservationComponent } from "@Components/ReservationComponent/ReservationComponent";
import { ModalReviews } from "@Components/ModalReviews/ModalReviews";
import { BookDetails } from "@Components/BookDetails/BookDetails";
import { ReviewList } from "@Components/ReviewList/ReviewList";
import { bookService } from "@Service/Book.service";
import { AuthContext } from "@Context/AuthContext";
import { type BookDetailDTO } from "@Domain/Book";
import { getGenreColors } from "@Utils/genreColors";

import "./DetailBook.css";
export const useAuth = () => useContext(AuthContext);
export const DetailBook = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { userId } = useAuth();
  const [book, setBook] = useState<BookDetailDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const today = new Date().toISOString().split('T')[0];
  const [fechaDesde, setFechaDesde] = useState(searchParams.get("from") || today);
  const [fechaHasta, setFechaHasta] = useState(searchParams.get("until") || today);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Evita disparar el fetch (y registrar un click) más de una vez por mismo libro+usuario.
  // El backend guarda un ClickLog por cada GET de detalle, así que necesitamos deduplicar acá.
  const lastFetchedKey = useRef<string | null>(null);

  useEffect(() => {
    if (!id || !userId) return;

    const key = `${id}:${userId}`;
    if (lastFetchedKey.current === key) return;
    lastFetchedKey.current = key;

    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        const data = await bookService.getDetailById(id, Number(userId));
        if (!controller.signal.aborted) setBook(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Error al traer el detalle del libro", error);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [id, userId]);

  if (loading && !book) {
    return (
      <div className="flex justify-center items-center h-screen">
         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!book) {
    return <div className="p-20 text-center font-bold text-red-500 text-xl">Error al cargar el libro.</div>;
  }

  const calcularDias = () => {
    if (!fechaDesde || !fechaHasta) return 0;
    const start = new Date(fechaDesde);
    const end = new Date(fechaHasta);
    if (end < start) return 0;
    const diff = end.getTime() - start.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
    return days > 0 ? days : 0;
  };
  const diasDeReserva = calcularDias();
  const totalCalculado = book ? (diasDeReserva * 5) + book.bibliokarmas : 0;
  const fullStars = Math.round(book.ranking);
  const emptyStars = 5 - fullStars;
  const genreColors = getGenreColors(book.genre);
  return (
    <div className="detail-container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
      <div className="text-sm font-medium text-gray-500 mb-6">
        Explorar <span className="mx-2">/</span> <span className="text-gray-900 font-bold">{book.title}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
        
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <DetailCard>
            <div className="mx-auto w-full max-w-[250px] aspect-[2/3] shadow-md rounded-xl overflow-hidden bg-gray-100">
              {book.imgUrl && !imgError ? (
                <img
                  src={book.imgUrl}
                  alt={`Portada de ${book.title}`}
                  className="w-full h-full object-cover block"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="detail-img-placeholder">
                  {book.title}
                </div>
              )}
            </div>
          </DetailCard>
          
          <ReservationComponent
            bookId={book.id}
            userId={Number(userId)}
            fechaDesde={fechaDesde} 
            setFechaDesde={setFechaDesde} 
            fechaHasta={fechaHasta} 
            setFechaHasta={setFechaHasta}
            diasDeReserva={diasDeReserva} 
          />
        </div>

        <div className="w-full lg:w-2/3">
          <div className="flex items-center gap-4 mb-2">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
              style={{ background: genreColors.bg, color: genreColors.text }}
            >
              {book.genre}
            </span>
            <div className="flex items-center text-yellow-500 text-sm font-bold">
              {"★".repeat(fullStars)}{"☆".repeat(emptyStars)}
              <span>({book.ranking.toFixed(1)})</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 break-words">{book.title}</h1>
          
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
                {book.author.charAt(0)}
             </div>
             <div>
               <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Autor</div>
               <div className="font-semibold text-gray-800">{book.author}</div>
             </div>
          </div>

          <div className="mb-10">
            <h3 className="font-bold text-gray-800 mb-3">Sinopsis</h3>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
              {book.description}
            </p>
          </div>

          <BookDetails book={book} totalCalculado={totalCalculado} />
          
          <ReviewList reviews={book.recentReviews} onOpenModal={() => setIsModalOpen(true)} />
          <ModalReviews 
            bookId={book.id} 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
          />
        </div>
      </div>
    </div>
  );
};