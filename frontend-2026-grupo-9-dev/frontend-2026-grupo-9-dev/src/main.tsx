import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import axios from "axios";

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  // Endpoints públicos que no requieren (ni deberían llevar) token
  const isPublicEndpoint =
    config.url?.includes("/user/login") ||
    config.url?.includes("/user/register") ||
    config.url?.includes("/healthCheck");

  if (token && !isPublicEndpoint) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

createRoot(document.getElementById("root")!).render(<App />);
