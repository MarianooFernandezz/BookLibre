import React, { useState } from "react";
import { DetailCard } from "@Components/Cards/DetailCard/DetailCard";
import type { ReservationDTO} from "Dto/ReservationDTO";

interface Props {
  reservation: ReservationDTO;
  showRateButton?: boolean;
  onRate?: (r: ReservationDTO) => void;
  type: "received" | "made";
}



export const ReservationCard: React.FC<Props> = ({ reservation, showRateButton = false, onRate, type }) => {
  const { titulo,calificacion, autor, imgUrl, from, until, karmaGanado, estado, prestadoPor, prestadoA } = reservation;
  const [imgError, setImgError] = useState(false);

  const badge = (() => {
    if (estado === "DEVUELTO") return { text: "DEVUELTO", color: "#fca5a5" };
    if (estado === "PRÓXIMO A VENCER") return { text: "PRÓXIMO A VENCER", color: "#f59e0b" };
    return { text: "ACTIVO", color: "#60a5fa" };
  })();

  return (
    <DetailCard className="reservation-item reservation-card">
      <div className="reservation-card-inner">
        <div className="reservation-cover">
          {imgUrl && !imgError ? (
            <img
              src={imgUrl}
              alt={`Portada de ${titulo}`}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="reservation-cover-placeholder">{titulo}</div>
          )}
          <span className="badge" style={{ background: badge.color }}>{badge.text}</span>
        </div>

        <div className="reservation-meta">
          <div className="meta-top">
            <h3 className="book-title">{titulo}</h3>
            <div className="book-author">{autor}</div>
            {calificacion != null && (
              <div className="rating-inline">★ {calificacion.toFixed(1)}</div>
            )}
          </div>

          <div className="meta-details">
          <div className="line">
           {type === "received"
            ? `Prestado por: ${prestadoPor ?? "-"}`
            : `Prestado a: ${prestadoA ?? "-"}`
}
          </div>
          <div className="line small">Rango: {from} - {until}</div>
          
          <div className="line small">Bibliokarma: +{karmaGanado}</div>
          </div>

          <div className="meta-actions">
            {showRateButton && (
              <button onClick={() => onRate && onRate(reservation)} className="btn-rate">Calificar</button>
            )}
          </div>
        </div>
      </div>
    </DetailCard>
  );
};

export default ReservationCard;
