import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./BookCard.css";
import { type UserCardDTO } from "@Domain/User";
import { StarIcon } from "@phosphor-icons/react";
import { formatBookState, getBookStateColors } from "@Utils/bookState";
import { getGenreColors } from "@Utils/genreColors";
import { getBookTypeColors } from "@Utils/bookTypeColors";
export interface BookCardProps {
  id?: string;
  imgUrl: string;
  genre: string;
  title: string;
  author: string;
  isbn: string;
  language: string;
  type: string;
  condition: string;
  owner: UserCardDTO;
  rating: number;
  bibliokarmas: number;
  reserved?: boolean;
  dateFrom?: string;
  dateUntil?: string;
}

export default function BookCard(bookProps: BookCardProps) {
  const navigate = useNavigate();
  const [, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const conditionLabel = formatBookState(bookProps.condition);
  const conditionStyle = getBookStateColors(bookProps.condition);
  const genreStyle = getGenreColors(bookProps.genre);
  const typeStyle = getBookTypeColors(
    typeof bookProps.type === "object" ? "" : bookProps.type
  );
  const handleClick = () => {
    const params = new URLSearchParams();
    if (bookProps.dateFrom) params.set("from", bookProps.dateFrom);
    if (bookProps.dateUntil) params.set("until", bookProps.dateUntil);
    const qs = params.toString();
    navigate(`/book/${bookProps.id}${qs ? `?${qs}` : ""}`);
  };
  return (
    <>
      <div
        className="book-card "
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleClick}
      >
        {/* Cover */}
        <div className="book-img-container relative flex justify-center items-center">
          {bookProps.imgUrl && !imgError ? (
            <>
              <img
                src={bookProps.imgUrl}
                alt={`Portada de ${bookProps.title}`}
                className={`book-img transition-all ${bookProps.reserved ? 'opacity-40 grayscale' : ''}`}
                onError={() => setImgError(true)}
              />
              {bookProps.reserved && (
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <span className="bg-[#eb644c] text-white text-sm font-black px-4 py-1.5 rounded-lg uppercase tracking-widest shadow-lg border-2 border-white/20 transform -rotate-12 backdrop-blur-sm">
                    Reservado
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="book-img-placeholder">
              {bookProps.title}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="book-info">
          {/* Genre + Rating */}
          <div className="genre-row">
            <span
              className="genre-badge"
              style={{ background: genreStyle.bg, color: genreStyle.text }}
            >
              {bookProps.genre}
            </span>
            <span className="book-rating">
              {bookProps.rating ?
                <>
                  <StarIcon size={16} weight="fill" color="#FBBF24" />
                  {bookProps.rating.toFixed(1)}
                </>
              : null}
            </span>
          </div>

          {/* Title + Author */}
          <h2 className="book-title">{bookProps.title}</h2>
          <p className="book-author">{bookProps.author}</p>

          <div className="divider" />

          {/* Meta grid */}
          <div className="meta-grid">
            <div className="meta-item">
              <span className="meta-label">ISBN</span>
              <span className="meta-value" style={{ fontSize: 11 }}>
                {bookProps.isbn}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Idioma</span>
              <span className="meta-value">{bookProps.language}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Tipo</span>
              <span
                className="type-badge"
                style={{ background: typeStyle.bg, color: typeStyle.text }}
              >
                {typeof bookProps.type === "object" ?
                  JSON.stringify(bookProps.type)
                : bookProps.type}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Bibliokarma</span>
              <span className="meta-value bibliokarma-value">
                {String(bookProps.bibliokarmas)}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Estado</span>
              <span
                className="condition-badge"
                style={{
                  background: conditionStyle.bg,
                  color: conditionStyle.text,
                }}
              >
                {conditionLabel}
              </span>
            </div>
          </div>

          {/* User */}
          <div className="user-row">
            {bookProps.owner.imgUrl ?
              <img
                src={bookProps.owner.imgUrl}
                alt={bookProps.owner.fullName}
                className="avatar"
              />
            : <div className="avatar-placeholder">
                {bookProps.owner.fullName?.[0]?.toUpperCase() ?? "U"}
              </div>
            }
            <span className="username">@{bookProps.owner.fullName}</span>
          </div>
        </div>
      </div>
    </>
  );
}
