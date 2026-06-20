import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { AppLayout } from "@Components/Layout/AppLayout"
import { Home } from "@Pages/Home/Home";
import { Profile } from "@Pages/Profile/Profile";
import { Edicion_Libro } from "@Pages/Edicion_Libro/Edicion_Libro";
import { Login } from "@Pages/Auth/Login/Login";
import { Register } from "@Pages/Auth/Register/Register";
import { DetailBook } from "@Pages/DetailBook/DetailBook";
import { ToastContainer } from "@Components/Toast/ToastContainer";
import { Reservations } from "@Pages/Reservations/Reservations";
import { Metricas } from "@Pages/Metricas/Metricas";
import { ProtectedRoute } from "@Components/Security/ProtectedRoute";
import { NotFound } from "@Pages/NotFound/NotFound";

const AppRoutes = () => (
  <Routes>

    <Route path="/" element={<Navigate to="/Login" replace />} />
    <Route path="/Login" element={<Login />} />
    <Route path="/Register" element={<Register />} />

    <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        <Route path="/Home" element={<Home />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Edicion_Libro/:id" element={<Edicion_Libro />} />
        <Route path="/book/:id" element={<DetailBook />} />
        <Route path="/Reservations" element={<Reservations />} />
        <Route path="/Metricas" element={<Metricas />} />
      </Route>
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export const AppRouter = () => (
  <Router>
    <AppRoutes />
    <ToastContainer />
  </Router>
);
