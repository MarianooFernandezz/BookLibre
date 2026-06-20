import { type ReviewDTO } from "@Domain/Book";
import { showError } from "@Utils/Error";
import { useEffect, useState } from "react";
import { bookService } from "@Service/Book.service";

interface ModalReviewsProps {
  bookId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const ModalReviews = ({ bookId, isOpen, onClose }: ModalReviewsProps) => {
  const [reviews, setReviews] = useState<ReviewDTO[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
        if (isOpen) {
          fetchReviews(0);
        }
    }, [isOpen]);   
  const fetchReviews = async (
      page: number,
    ) => {
      try {
        setLoading(true);
        const result = await bookService.getReviews(
          bookId,
          page,
        );
        setReviews(result);
        setPage(page);
      } catch (err) {
        showError(err);
      } finally {
        setLoading(false);
      }
    
    };

  return (
    <> 
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 font-bold"
            >
              ✕
            </button>

            <h2 className="mb-4 text-2xl font-bold text-gray-800">
              Reseñas de la Comunidad
            </h2>

            <div className="mt-4">
              {loading ? (
                <div className="flex justify-center items-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                </div>
              ) : reviews.length === 0 ? (
                <p className="text-center text-gray-500 py-10">
                  Aún no hay reseñas para este libro.
                </p>
              ) : (
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                  {reviews.map((review, idx) => (
                    <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                          {review.reviewerName.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-gray-800">{review.reviewerName}</div>
                          <div className="text-yellow-400 text-xs">
                            {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
              <button
                onClick={() => fetchReviews(page - 1)}
                disabled={page === 0 || loading}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md disabled:opacity-50 hover:bg-gray-200 transition-colors"
              >
                Anterior
              </button>
              
              <span className="text-sm text-gray-500 font-medium">
                Página {page + 1}
              </span>
              
              <button
                onClick={() => fetchReviews(page + 1)}
                disabled={reviews.length < 6 || loading} 
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:opacity-50 hover:bg-blue-700 transition-colors"
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
