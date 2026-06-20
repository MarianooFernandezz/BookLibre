import api from "../Axios/AxiosConfig";
import {
  type Book,
  type BookUpdateDTO,
  type BookDetailDTO,
  type ReviewDTO,
  type SortOption,
} from "@Domain/Book";
import { type BookFilter, type BookCreateDTO } from "@Domain/Book";

interface SearchResponse {
  books: Book[];
  totalPages: number;
}
class BookService {
  async getAll(): Promise<Book[]> {
    const res = await api.get<Book[]>(`/book/getAll`);
    return res.data;
  }

  async search(
    userId: number,
    bookName: string,
    page: number,
    quantity: number,
    sortType?: SortOption,
    filter?: BookFilter,
  ) {
    const res = await api.post<SearchResponse>(`/book/search`, {
      userId,
      bookName,
      filter,
      sortType,
      page,
      quantity,
    });
    return res.data;
  }

  async delete(book: Book) {
    if (!book.id) {
      console.log(book);
      throw new Error("No se puede eliminar un libro sin ID");
    }
    return await api.delete(`/book/${book.id}`);
  }

  async create(userId: number, newBook: BookCreateDTO): Promise<Book> {
    const res = await api.post<Book>(`/book/user/${userId}`, newBook);
    return res.data;
  }

  async getById(id: string): Promise<BookUpdateDTO> {
    const res = await api.get<BookUpdateDTO>(`/book/getUpdateById/${id}`, {});
    return res.data;
  }

  async updateBook(
    id: string,
    updated_book: BookUpdateDTO,
  ): Promise<BookUpdateDTO> {
    const res = await api.put(`/book/update/${id}`, updated_book, {});
    return res.data;
  }

  async getDetailById(bookId: string, userId: number) {
    const res = await api.get<BookDetailDTO>(
      `/book/getDetailById/${bookId}/user/${userId}`,
    );
    return res.data;
  }

  async reserveBook(
    bookId: string,
    userId: number,
    request: { fechaDesde: string; fechaHasta: string },
  ) {
    const res = await api.post(`/book/${bookId}/reserve/${userId}`, request);
    return res.data;
  }

  async getReviews(bookId: string, page: number) {
    const res = await api.get<ReviewDTO[]>(
      `/book/${bookId}/reviews?page=${page}`,
    );
    return res.data;
  }

  async getPopular(id: number): Promise<Book[]> {
    const res = await api.get<Book[]>(`/home/popular`, {
      params: { userId: id },
    });
    return res.data;
  }
}

export const bookService = new BookService();
