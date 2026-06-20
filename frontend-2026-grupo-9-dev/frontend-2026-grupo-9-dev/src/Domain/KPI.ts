export interface ConversionRateItem {
  bookId: string;
  title: string;
  clicks: number;
  reservations: number;
  conversionRate: number;
}

export interface LeaderboardRow {
  user: string;
  bibliokarmas: number;
}

export interface CatalogHealth {
  total: number;
  prestados: number;
  disponiblesNuncaReservados: number;
  disponiblesReservadosAFuturo: number;
  disponiblesDevueltos: number;
}


export type BookTypeFqn =
  | "com.BookLibre.domain.CommonStrategy"
  | "com.BookLibre.domain.DedicationStrategy"
  | "com.BookLibre.domain.CollectableStrategy";

export const BOOK_TYPE_LABELS: Record<BookTypeFqn, string> = {
  "com.BookLibre.domain.CommonStrategy": "Libro Común",
  "com.BookLibre.domain.DedicationStrategy": "Con Dedicatoria",
  "com.BookLibre.domain.CollectableStrategy": "Coleccionable",
};

// Traduce el FQN al nombre
export function bookTypeLabel(fqn: string): string {
  return BOOK_TYPE_LABELS[fqn as BookTypeFqn] ?? fqn;
}

export interface RatingItem {
  bookType: BookTypeFqn;
  averageRating: number;
}



export interface ActivityFeedItem {
  id: string;
  fecha: string;
  tipoEvento: "LIBRO_NUEVO" | "RESERVA_CONFIRMADA";
  titulo: string;
  usuario: string;
}
