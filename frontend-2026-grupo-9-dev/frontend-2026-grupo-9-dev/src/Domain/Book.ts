import type { UserDTO } from "./User";
import { type UserCardDTO } from "./User";
import { Dayjs } from "dayjs";

export interface BookDTO {
  title: string;
  type: BookTypeStrategy;
  description: string;
  genre: BookGenre;
  author: string;
  totalPages: number;
  isbn: string;
  language: BookLanguage;
  publicationDate: string;
  state: BookState;
  reservationsAmout: number;
  reserved?: boolean;
  reservationBeginDate: Date;
  reservationEndDate: Date;
  owner?: UserDTO;
  reader?: UserDTO;
  editorial: string;
  imgUrl: string;
}

export interface Book {
  id?: string;
  title: string;
  type: string;
  genre: string;
  author: string;
  isbn: string;
  language: string;
  state: string;
  reserved: boolean;
  owner: UserCardDTO;
  imgUrl: string;
  addedDate: string;
  rating: number;
  bibliokarmas: number;
}

export interface ReviewDTO {
  reviewerName: string;
  comment: string;
  rating: number;
}
export interface BookDetailDTO {
  id: string;
  title: string;
  author: string;
  description: string;
  type: BookTypeStrategy | string;
  genre: BookGenre | string;
  totalPages: number;
  language: BookLanguage | string;
  editorial: string;
  publicationDate: string;
  isbn: string;
  state: BookState | string;
  ranking: number;
  bibliokarmas: number;
  recentReviews: ReviewDTO[];
  imgUrl: string;
}

export interface BookUpdateDTO {
  title: string;
  type: BookTypeStrategy;
  genre: BookGenre;
  language: BookLanguage;
  editorial: string;
  totalPages: number;
  author: string;
  state: BookState;
  publicationDate: string;
  isbn: string;
  imgUrl: string;
  description: string;
}

export interface FormBookState {
  title: string;
  type: BookTypeStrategy;
  genre: BookGenre;
  author: string;
  language: BookLanguage;
  state: BookState;
  editorial: string;
  publicationDate: string;
  totalPages: number;
  isbn: string;
  description: string;
  imgUrl: string;
}

// export type BookGenre =
//   | "Drama"
//   | "Ciencia Ficción"
//   | "Romance"
//   | "Autoayuda"
//   | "Diseño"
//   | "Literatura Clásica";
// export type BookLanguage = "Español" | "Inglés" | "Francés" | "Portugués";
// export type BookState =
//   | "Excelente"
//   | "Muy Bueno"
//   | "Bueno"
//   | "Malo"
//   | "Regular";
// export type BookTypeStrategy = "Común" | "Con dedicatoria" | "Coleccionable";

interface PageRange {
  min: number;
  max: number;
}

interface DateRange {
  from: Dayjs;
  until: Dayjs;
}

export interface BookFilter {
  genres: string[];
  pageRange: PageRange;
  dateRange: DateRange;
  isbn: string;
  owner: string;
}

export const BOOK_GENRES = [
  "Drama",
  "Ciencia Ficción",
  "Romance",
  "Autoayuda",
  "Diseño",
  "Literatura Clásica",
] as const;

export const BOOK_LANGUAGES = [
  "Español",
  "Inglés",
  "Francés",
  "Portugués",
  "Alemán",
  "Italiano",
  "Japonés",
  "Chino",
  "Ruso",
  "Árabe",
  "Neerlandés",
  "Coreano",
  "Polaco",
  "Sueco",
] as const;

export const BOOK_STATES = [
  "Excelente",
  "Muy Bueno",
  "Bueno",
  "Malo",
  "Regular",
] as const;

export const BOOK_TYPES = [
  "Común",
  "Con dedicatoria",
  "Coleccionable",
] as const;

export interface BookCreateDTO {
  title: string;
  type: string;
  description: string;
  genre: string;
  author: string;
  totalPages: number | "";
  isbn: string;
  language: string;
  publicationDate: Dayjs | null;
  state: string;
  editorial: string;
  imgUrl: string;
}

export type SortOption = "title" | "author" | "user";

export type BookGenre = (typeof BOOK_GENRES)[number];
export type BookLanguage = (typeof BOOK_LANGUAGES)[number];
export type BookState = (typeof BOOK_STATES)[number];
export type BookTypeStrategy = (typeof BOOK_TYPES)[number];
