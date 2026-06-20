import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@Context/AuthContext"; 
import "./NotFound.css";
import notFoundErrorImage from "../../Assets/NotFoundException.png";

export const NotFound = () => {
  const location = useLocation();
  const { token } = useContext(AuthContext);

  const destinationUrl = token ? "/Home" : "/Login";
  const linkText = token ? "Volver al inicio" : "Volver al login";

  return (
    <section className="not-found-container">

        <p className="not-found-text">
        <span>Página no encontrada.</span>
        </p>    
        <img
        className="not-found-img"
        src={notFoundErrorImage}
        alt="404 error: Página no encontrada"
      />
      <p className="texto-ruta text-slate-500 font-medium mb-6">
        La ruta <span className="font-bold">"{location.pathname}"</span> no existe.
      </p>

      <Link className="not-found-link" to={destinationUrl}>
        {linkText}
      </Link>
    </section>
  );
};