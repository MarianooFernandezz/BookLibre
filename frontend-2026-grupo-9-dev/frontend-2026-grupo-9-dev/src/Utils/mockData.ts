import { type BookDetailDTO } from "@Domain/Book";

export const mockBook: BookDetailDTO = {
  id: "1",
  title: "El Gran Gatsby",
  author: "F. Scott Fitzgerald",
  description:
    "El Gran Gatsby es una novela de 1925 del escritor estadounidense F. Scott Fitzgerald. Ambientada en la Era del Jazz en Long Island, cerca de la ciudad de Nueva York, la novela describe las interacciones del narrador en primera persona Nick Carraway con el misterioso millonario Jay Gatsby y la obsesión de Gatsby por reunirse con su antigua amante, Daisy Buchanan.\n\nLa novela se inspiró en un romance juvenil que Fitzgerald tuvo con una socialité, y en las fiestas a las que asistió en la costa norte de Long Island en 1922.",
  type: "Con Dedicatoria",
  genre: "Ficción Clásica",
  totalPages: 180,
  language: "Inglés",
  editorial: "Scribner",
  publicationDate: "10 Abril, 1925",
  isbn: "978-0743273565",
  state: "Bueno",
  ranking: 4.5,
  bibliokarmas: 1255,
  recentReviews: [
    {
      reviewerName: "Jane Doe",
      comment:
        "Un clásico atemporal. La prosa de Fitzgerald es inigualable, capturando la esencia de la Era del Jazz maravillosamente.",
      rating: 5.0,
    },
    {
      reviewerName: "Mark Smith",
      comment:
        "El simbolismo en este libro es increíble. La luz verde, los ojos del Dr. T.J. Eckleburg...",
      rating: 4.5,
    },
  ],
  imgUrl:
    "https://portallibros.com/wp-content/uploads/2021/02/El-principito.jpg",
};
