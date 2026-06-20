import api from "../Axios/AxiosConfig";
import { type ProfileResponse, type User } from "@Domain/User.ts";
import {
  type UserUpdateDTO,
  type UserUpdateResponseDTO,
} from "@Domain/User.ts";

class UserService {
  async get(id: number): Promise<User> {
    const res = await api.get<User>(`/user/${id}`);
    return res.data;
  }

  async getProfile(id: number): Promise<ProfileResponse> {
    const res = await api.get<ProfileResponse>(`/user/${id}/profile`);

    res.data.clicks = new Map(Object.entries(res.data.clicks)); // cast de Record a Map (axios castea a Record nada mas)

    return res.data;
  }

  async update(
    id: number,
    user: UserUpdateDTO,
  ): Promise<UserUpdateResponseDTO> {
    const res = await api.put<UserUpdateResponseDTO>(`/user/${id}`, user);
    return res.data;
  }
}

export const userService = new UserService();
