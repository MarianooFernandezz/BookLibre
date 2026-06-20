import axios from "axios";
import { TOKEN_KEY, REFRESH_TOKEN_KEY, API_URL } from "../Service/Config";
import { AuthService } from "../Service/AuthService";


const api = axios.create({
  baseURL: API_URL,
});

let isRefreshing = false;

type QueueItem = {
  resolve: (token: string | null) => void;
  reject: (error: any) => void;
};

let failedQueue: QueueItem[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });

  failedQueue = [];
};

/**
 * =========================
 * REQUEST INTERCEPTOR
 * =========================
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  const isPublic =
    config.url?.includes("/login") ||
    config.url?.includes("/register") ||
    config.url?.includes("/refresh");

  if (token && !isPublic) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/**
 * =========================
 * RESPONSE INTERCEPTOR
 * =========================
 */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      /**
       * Si ya se está refrescando → encolamos request
       */
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

        if (!refreshToken) throw new Error("No refresh token");

        const res = await api.post("/user/refresh", {
          refreshToken,
        });

        const newToken = res.data.token ;

        if (!newToken) throw new Error("No token returned from refresh");

        localStorage.setItem(TOKEN_KEY, newToken);

        processQueue(null, newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);

        AuthService.logout();
        window.location.href = "/login";

        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;