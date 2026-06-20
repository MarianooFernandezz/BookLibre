import { HandWavingIcon } from "@phosphor-icons/react"
import { Navigate, useNavigate } from "react-router-dom"
import { AuthInput } from "@Components/Auth input/AuthInput"
import { AuthForm } from "@Components/Auth Form/AuthForm"
import { useContext } from "react"
import { AuthContext } from "../../../Context/AuthContext"
import { AuthService } from "../../../Service/AuthService"
import { showError } from "@Utils/Error"
import { TOKEN_KEY,REFRESH_TOKEN_KEY } from "@Service/Config"

export const Login = () => {
    const navigate = useNavigate()
    const { setAuthData } = useContext(AuthContext)
    const { token } = useContext(AuthContext);

    if (token) { //si ya estabamos logueados, vamos al home directamente
    return <Navigate to="/Home" replace />;
    }

    return (
        <AuthForm
            LogoIcon={HandWavingIcon}
            title="Book Libre"
            subtitle="Por favor ingresá tus datos para continuar leyendo"
            buttonText="Ingresar"
            onSubmit={async (e: any) => {
                if (!e) return;
                const formData = new FormData(e.currentTarget);
                const email = formData.get("email") as string;
                const password = formData.get("password") as string;

              try {
                    const response = await AuthService.login({ email, password });

                    if (response?.id && response?.token) {
                        localStorage.setItem(TOKEN_KEY, response.token);
                        localStorage.setItem(REFRESH_TOKEN_KEY, response.refreshToken);
                        setAuthData(String(response.id), response.token);
                        navigate("/Home");
                    } else {
                        showError("Usuario y/o contraseña incorrectos");
                    }
                } catch {
                    showError("Usuario y/o contraseña incorrectos");
                }
            }}
            redirectText="¿Aún no tienes cuenta?"
            redirectLinkText="¡Registrate Gratis!"
            redirectUrl="/Register"
        >
            <AuthInput label="Correo Electrónico" type="email" id="email" />
            <AuthInput label="Contraseña" type="password" id="password" />
            <div className="login-form-options">
                <input type="checkbox" id="remember" name="remember" />
                <label className="font-bold pl-1.5 select-none" htmlFor="remember">Recordarme</label>
            </div>
        </AuthForm>
    )
}