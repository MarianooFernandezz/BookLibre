import { DetailCard } from "@Components/Cards/DetailCard/DetailCard";
import { type ReviewDTO } from "@Domain/Book";

export function ReviewList ({ reviews, onOpenModal}: { reviews: ReviewDTO[], onOpenModal: () => void }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-gray-800">Reseñas de la Comunidad</h3>
        <button onClick={onOpenModal} className="text-sm font-medium text-gray-500 hover:text-blue-500">Ver todas las reseñas →</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, idx) => (
          <DetailCard key={idx} padding="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                {review.reviewerName.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-sm text-gray-800">{review.reviewerName}</div>
                <div className="text-yellow-400 text-xs">
                  {"★".repeat(Math.round(review.rating))}{"☆".repeat(5 - Math.round(review.rating))}
                </div>
              </div>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed italic">"{review.comment}"</p>
          </DetailCard>
        ))}
      </div>
    </div>
  );
};