import type { RatingDTO, ReservationDTO } from "Dto/ReservationDTO";
import React, { useState } from "react";

interface Props {
  reservation: ReservationDTO;
  onSubmit: (dto: RatingDTO) => void;
  onCancel: () => void
}

const RatingForm: React.FC<Props> = ({ reservation: _reservation, onSubmit, onCancel }) => {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState("")

  const calculateRating = (e: React.MouseEvent<HTMLSpanElement>, star: number) => {
    const { left, width } = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - left
    const value = x < width / 2 ? star - 0.5 : star
    return value
  }

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>, star: number) => {
    setRating(calculateRating(e, star))
  }

  const handleHover = (e: React.MouseEvent<HTMLSpanElement>, star: number) => {
    setHover(calculateRating(e, star))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 

    onSubmit({
      rating,
      comment
    });
  };

  const renderStar = (index: number) => {
    const value = hover || rating

    if (value >= index) return "★"
    if (value >= index - 0.5) return "⯨" // media estrella
    return "☆"
  }

  return (
    <form onSubmit={handleSubmit}>

      <div style={{ fontSize: "30px", marginBottom: "10px" }}>
        {[1,2,3,4,5].map((star) => (
          <span
            key={star}
            style={{
              cursor: "pointer",
              color: "#f59e0b",
              marginRight: "4px"
            }}
            onClick={(e) => handleClick(e, star)}
            onMouseMove={(e) => handleHover(e, star)}
            onMouseLeave={() => setHover(0)}
          >
            {renderStar(star)}
          </span>
        ))}
      </div>

      <textarea
        placeholder="Escribe un comentario..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          borderRadius: "8px",
          border: "1px solid #e5e7eb",
          marginBottom: "10px"
        }}
      />

      <div style={{ display: "flex", gap: "10px" }}>
        <button type="submit" className="btn-primary" disabled={rating === 0}>
          Enviar
        </button>

        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
      </div>

      <p style={{ marginTop: "8px", color: "#6b7280" }}>
        Puntaje: {rating}
      </p>

    </form>
  )
}

export default RatingForm