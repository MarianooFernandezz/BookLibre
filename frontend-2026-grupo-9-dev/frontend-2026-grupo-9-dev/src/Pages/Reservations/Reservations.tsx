import React, { useEffect, useState, useContext } from "react";
import {reservationService} from "@Service/ReservationService";
import ReservationCard from "@Components/Reservations/ReservationCard";
import RatingForm from "@Components/Reservations/RatingForm";
import { MADE, RECEIVED} from "@Utils/reservationsMock";
import type { ReservationDTO,RatingDTO} from "Dto/ReservationDTO";
import { toasts } from "@Components/Toast/toastStore";
import "./Reservations.css";
import { useNavigate } from "react-router-dom"
import { AuthContext } from "@Context/AuthContext";

export const Reservations: React.FC = () => {
  const [made, setMade] = useState<ReservationDTO[]>([]);
  const [received, setReceived] = useState<ReservationDTO[]>([]);
  const [loadingMade, setLoadingMade] = useState(false);
  const [loadingReceived, setLoadingReceived] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usingMock, setUsingMock] = useState(false);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"received" | "made">("received");
  const [search, setSearch] = useState("");
  const [ratingFor, setRatingFor] = useState<ReservationDTO | null>(null);
  const { userId } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  

  useEffect(() => {
    setCurrentPage(1);
    const useMockParam =
      new URLSearchParams(window.location.search).get("mock") === "true";

    if (useMockParam) {
      setMade(MADE);
      setReceived(RECEIVED);
      setUsingMock(true);
      return;
    }

    const load = async () => {
      try {
        setLoadingMade(true);
        setLoadingReceived(true);
        setError(null);

        if (!userId) return;
       const [madeRes, receivedRes] = await Promise.all([
          reservationService.getReservationsMade(Number(userId)),
          reservationService.getReservationsReceived(Number(userId)),
        ]);
        //queda al revez por el titulo de las pestañas 
        setMade(receivedRes ?? []);
        setReceived(madeRes ?? []);
      } catch (err: any) {
        console.warn("Reservations fetch failed:", err);

        setError("Hubo un error al cargar tus reservas. Intentá nuevamente.");

        setMade([]);
        setReceived([]);
      } finally {
        setLoadingMade(false);
        setLoadingReceived(false);
      }
    };

    load();
  }, [activeTab]);

  const list = activeTab === "received" ? received : made;

  const filtered = list.filter((r) => {
  const q = search.trim().toLowerCase();
    if (!q) return true;

    return (
      r.titulo.toLowerCase().includes(q) ||
      r.autor.toLowerCase().includes(q)
    );
  });


  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleRate = (reservation: ReservationDTO) => {
    setRatingFor(reservation);
  };
  const submitRating = async (dto: RatingDTO) => {
    if (!ratingFor?.id) return;

    try {
      await reservationService.rateReservation(ratingFor.id, dto);

      setReceived((prev) =>
        prev.map((r) =>
          r.id === ratingFor.id
            ? { ...r, myCalificacion: dto.rating }
            : r
        )
      );

      toasts.push("Calificación enviada correctamente", { type: "success" }); // ✅

      setRatingFor(null);
    } catch (err) {
      console.error("Error rating reservation", err);

      toasts.push("Error al calificar la reserva", { type: "error" }); // ✅
    }
  };

  return (
    <div className="reservations-page container">
      <h1 className="page-title">Préstamos de libros</h1>

      <p className="subtitle">
        Aquí vas a encontrar toda la información sobre el intercambio de libros
        con otros usuarios.
      </p>

      <div className="tabs">
        <button
          className={`tab ${activeTab === "received" ? "active" : ""}`}
          onClick={() => setActiveTab("received")}
        >
          Prestados a mí
        </button>

        <button
          className={`tab ${activeTab === "made" ? "active" : ""}`}
          onClick={() => setActiveTab("made")}
        >
          Prestados por mí
        </button>
      </div>

      <div style={{ marginTop: 12 }}>
        <input
          placeholder="Buscar por título, autor..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {usingMock && (
        <div className="mock-banner">
          Mostrando datos mock (modo desarrollo)
        </div>
      )}

      {error && <div className="error">{error}</div>}

      <div className="cards-grid">
        {paginated.map((r, index) => (
          <ReservationCard
            key={`${r.id}-${index}`}
            reservation={r}
            showRateButton={activeTab === "received" && r.myCalificacion === null}
            onRate={handleRate}
            type={activeTab}
          />
        ))}

        {!error && !loadingMade && !loadingReceived && filtered.length === 0 && (
          <div className="muted">
            {search.trim()
              ? "No hay resultados para tu búsqueda."
              : activeTab === "received"
                ? "Todavía no te prestaron ningún libro."
                : "Todavía no prestaste ningún libro."}
          </div>
        )}
      </div>

      <div className="pagination">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          &lt;
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            className={`page-btn ${currentPage === page ? "active" : ""}`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          &gt;
        </button>
      </div>
            {ratingFor && (
        <div className="rating-modal-overlay" onClick={() => setRatingFor(null)}>
          <div className="rating-panel" onClick={(e) => e.stopPropagation()}>
            <h3>Calificar: {ratingFor.titulo}</h3>

            <RatingForm
              reservation={ratingFor}
              onSubmit={submitRating}
              onCancel={() => setRatingFor(null)}
            />
          </div>
        </div>
      )}

      <div className="cta-box">
        <h4>¿Quieres leer algo nuevo?</h4>

        <p>
          Explora la biblioteca y solicita libros en préstamo de otros lectores
          de la comunidad.
        </p>

        <button
          className="cta-btn"
          onClick={() => navigate("/home")}
        >
          Explorar Catálogo
        </button>
      </div>
    </div>
  );
};

export default Reservations;