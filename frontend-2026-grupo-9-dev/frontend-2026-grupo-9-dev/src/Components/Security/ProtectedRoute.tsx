import { Navigate, Outlet } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { showError } from "@Utils/Error"; 

export const ProtectedRoute = () => {
  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (!token) {
      showError("Necesitás loguearte para acceder a la aplicación");
    }
  }, [token]);

  if (!token) {
    return <Navigate to="/Login" replace />;
  }

  return <Outlet />;
};