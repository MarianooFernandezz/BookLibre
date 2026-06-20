import { useState } from "react";
import { DetailCard } from "@Components/Cards/DetailCard/DetailCard";
import { bookService } from "@Service/Book.service";
interface ReservationProps {
  bookId: string;
  userId: number;
  fechaDesde: string;
  setFechaDesde: (val: string) => void;
  fechaHasta: string;
  setFechaHasta: (val: string) => void;
  diasDeReserva: number;
}
export function ReservationComponent({ bookId, userId, fechaDesde, setFechaDesde, fechaHasta, setFechaHasta, diasDeReserva }: ReservationProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

const handleReserve = async () => {
    if (diasDeReserva <= 0) {
      setError("La fecha de devolución debe ser posterior a la de recogida.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      
      const response = await bookService.reserveBook(bookId, userId, { fechaDesde, fechaHasta });
      
      setSuccess(`${response.mensaje}. Ahora tenés ${response.bibliokarmasActuales} Bibliokarmas.`);

      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("karmasUpdated", { detail: response.bibliokarmasActuales })
        );
      }, 300);

    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Ocurrió un error al confirmar la reserva.");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <DetailCard className="reservation-card border-1 border-red-200">
      <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
        <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Tu Reserva
      </h3>
      
      <div className="mb-4">
        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Fechas Seleccionadas</label>
        <div className="flex gap-2">
          <input type="date" value={fechaDesde} onChange={(e) => {setFechaDesde(e.target.value) , setError(null),  setSuccess(null)} } className="input input-bordered input-sm w-full text-xs" />
          <input type="date" value={fechaHasta} onChange={(e) => {setFechaHasta(e.target.value) , setError(null),  setSuccess(null)} } className="input input-bordered input-sm w-full text-xs" />
        </div>
      </div>

      <div className="space-y-3 text-sm mb-6 border-t border-gray-100 pt-4">
        <div className="flex justify-between text-gray-500">
          <span>Recogida</span>
          <span className="font-semibold text-gray-800">{fechaDesde}</span>
        </div>
        <div className="flex justify-between text-gray-500">
          <span>Devolución</span>
          <span className="font-semibold text-gray-800">{fechaHasta}</span>
        </div>
        <div className="flex justify-between text-gray-500 font-medium">
          <span>Duración</span>
          <span className="text-blue-500">{diasDeReserva} Días</span>
        </div>
      </div>

      {error && <div className="mb-4 text-xs text-red-600 bg-red-50 p-2 rounded border border-red-200">{error}</div>}
      {success && <div className="mb-4 text-xs text-green-700 bg-green-50 p-2 rounded border border-green-200 font-semibold">{success}</div>}

      <button 
        onClick={handleReserve} 
        disabled={loading || success !== null} 
        className="w-full bg-red-400 hover:bg-red-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors shadow-sm flex justify-center items-center"
      >
        {loading ? <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span> : "Confirmar Reserva"}
      </button>
      <p className="text-center text-xs text-gray-400 mt-3 px-4">
        Al confirmar esta reserva se acreditarán los Bibliokarmas correspondientes.
      </p>
    </DetailCard>
  );
};