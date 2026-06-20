import { API_URL } from "./Config.ts"
import api from "../Axios/AxiosConfig";
import type { ReservationDTO,RatingDTO } from "Dto/ReservationDTO";

class ReservationService {

  async getReservationsReceived(userId: number): Promise<ReservationDTO[]> {
    const res = await api.get(
      `${API_URL}/user/${userId}/reservations/received`
    )
    return res.data
  }

  async getReservationsMade(userId: number): Promise<ReservationDTO[]> {
    const res = await api.get(
      `${API_URL}/user/${userId}/reservations/made`
    )
    return res.data
  }
  async rateReservation(
    reservationId: number,RatingDTO: RatingDTO
  ): Promise<void> {

    await api.post(
      `${API_URL}/reservations/${reservationId}/rate`,RatingDTO
    )
  }
}

export const reservationService = new ReservationService()