export type ReservationDTO = {
  id: number;
  estado: string;
  titulo: string;
  calificacion: number| null;
  myCalificacion: number| null;
  autor: string;
  prestadoPor: string | null;
  prestadoA: string | null;
  genero: string;
  karmaGanado: number;
  from: string;
  until: string;
  imgUrl: string;
};

export type RatingDTO = {
  rating: number;
  comment?: string;
};
