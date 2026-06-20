import { type Book } from "./Book";
export interface UserDTO {
  //esto si necesitan modificarlo, adelante, necesito la clase nomas
  fullName: string;
  description: string;
  email: string;
  phone: string;
  city: string;
  // role: List<Role>? = null
  biblioKarmas: number;
  password: string;
}

export interface UserCardDTO {
  fullName: string;
  imgUrl: string;
}

export interface User {
  id: number;
  fullName: string;
  description: string;
  registerDate: string; // LocalDate serialised as ISO string
  biblioKarmas: number;
  email: string;
  phone: string;
  city: string;
  roles: Role[];
  imgUrl: string;
  lentBooks: number;
  readedBooks: number;
  ownedBooks: Book[];
}

export interface UserUpdateDTO {
  fullName: string;
  description: string;
  email: string;
  phone: string;
  city: string;
  roles: Role[];
  imgUrl: string;
}

export interface UserUpdateResponseDTO {
  user: User;
  token: string;
}

export interface ProfileResponse {
  user: User;
  clicks: Map<string, number>;
}

export const Role = {
  READER: "READER",
  PUBLISHER: "PUBLISHER",
} as const;

export type Role = (typeof Role)[keyof typeof Role];
