import type { ReservationDTO } from "Dto/ReservationDTO";

export const MADE: ReservationDTO[] = [
  {
    id: 1,
    estado: "BUENO",
    titulo: "El Aleph",
    calificacion: 0.0,
    autor: "Jorge Luis Borges",
    prestadoPor: null,
    prestadoA: null,
    genero: "Ficción",
    karmaGanado: 21578835,
    from: "2026-03-14",
    until: "2026-03-21",
    myCalificacion: null,
    imgUrl: "/src/Assets/mock-covers/cover-1.jpg",
  },
];

export const RECEIVED: ReservationDTO[] = [
  {
    id: 2,
    estado: "MUY_BUENO",
    titulo: "1984",
    calificacion: 0.0,
    autor: "George Orwell",
    prestadoPor: "Bob Publisher",
    prestadoA: null,
    genero: "Distopía",
    karmaGanado: 225,
    from: "2026-03-23",
    until: "2026-03-28",
    myCalificacion: null,
    imgUrl: "/src/Assets/mock-covers/cover-1.jpg",
  },
];

export default { MADE, RECEIVED };