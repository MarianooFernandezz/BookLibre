import { BookOpen, TrendUp, UserCircleIcon, List } from "@phosphor-icons/react";
import { userService } from "@Service/User.service";
import { useEffect, useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "@Context/AuthContext";

export const NavBar = () => {
  const [biblioKarmas, setBiblioKarmas] = useState<number>(0);
  const [loadingKarmas, setLoadingKarmas] = useState<boolean>(true);
  const navigate = useNavigate();
  const { userId, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/Login");
  };

  useEffect(() => {
    const fetchUserKarmas = async () => {
      try {
        if (!userId) return;
        setLoadingKarmas(true);
        const userProfile = await userService.get(Number(userId));
        setBiblioKarmas(userProfile.biblioKarmas);
      } catch (error) {
        console.error("Error al obtener los bibliokarmas:", error);
      } finally {
        setLoadingKarmas(false);
      }
    };

    fetchUserKarmas();
    const handleUpdateEvent = (e: Event) => {
      const customEvent = e as CustomEvent;

      if (customEvent.detail !== undefined) {
        setBiblioKarmas(customEvent.detail);
        setLoadingKarmas(false);
      } else {
        fetchUserKarmas();
      }
    };

    window.addEventListener("karmasUpdated", handleUpdateEvent);

    return () => {
      window.removeEventListener("karmasUpdated", handleUpdateEvent);
    };
  }, [userId]);

  return (
    <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-10000">
      <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="navbar-start">
          {/* Menú hamburguesa: solo en mobile/tablet (en lg+ se usa el navbar-center) */}
          <div className="dropdown lg:hidden">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
              <List size={24} />
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 font-medium"
            >
              <li className="pointer-events-none mb-1">
                <span className="flex items-center gap-2 text-slate-700 font-bold">
                  <TrendUp size={16} weight="bold" />
                  {loadingKarmas ? "Cargando..." : `Bibliokarma ${biblioKarmas}`}
                </span>
              </li>
              <li><NavLink to="/Home">Inicio</NavLink></li>
              <li><NavLink to="/Reservations">Mis Préstamos</NavLink></li>
              <li><NavLink to="/Metricas">Métricas</NavLink></li>
              <li><NavLink to="/Profile">Perfil</NavLink></li>
            </ul>
          </div>

          <NavLink
            to="/Home"
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="text-blue-500">
              <BookOpen size={32} weight="fill" />
            </div>
            <span className="text-xl font-extrabold text-[#1A202C] tracking-tight">
              BookLibre
            </span>
          </NavLink>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="flex gap-8 font-semibold text-sm">
            <li>
              <NavLink
                to="/Home"
                className={({ isActive }) =>
                  isActive ? "text-blue-500" : (
                    "text-slate-500 hover:text-slate-800 transition-colors"
                  )
                }
              >
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Reservations"
                className={({ isActive }) =>
                  isActive ? "text-blue-500" : (
                    "text-slate-500 hover:text-slate-800 transition-colors"
                  )
                }
              >
                Mis Préstamos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Metricas"
                className={({ isActive }) =>
                  isActive ?
                    "text-blue-500 flex items-center gap-1.5"
                  : "text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1.5"
                }
              >
                Métricas
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Profile"
                className={({ isActive }) =>
                  isActive ? "text-blue-500" : (
                    "text-slate-500 hover:text-slate-800 transition-colors"
                  )
                }
              >
                Perfil
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="navbar-end flex items-center gap-6">
          <NavLink
            to="/Profile"
            className="hidden sm:flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-medium text-sm"
          >
            <TrendUp size={20} weight="bold" />
            <span>
              {loadingKarmas ? "Cargando..." : `Bibliokarma ${biblioKarmas}`}
            </span>
          </NavLink>

          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
              <div className="w-9 rounded-full">
                <UserCircleIcon size={37} />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 font-medium"
            >
              <li>
                <button onClick={handleLogout} className="text-red-500">
                  Cerrar Sesión
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};
