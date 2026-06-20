import { UserPlusIcon } from "@phosphor-icons/react"
import { AuthInput } from "@Components/Auth input/AuthInput"
import { useNavigate } from "react-router-dom"
import { AuthForm } from "@Components/Auth Form/AuthForm"
import { AuthService } from "@Service/AuthService"
import { showError, showSuccess } from "@Utils/Error"

export const Register = () => {
    const navigate = useNavigate();

    return (
        <AuthForm
            LogoIcon={UserPlusIcon}
            title="Creá tu cuenta"
            subtitle="Unete a nuestra comunidad y empezá a leer."
            buttonText="Crear cuenta"
            onSubmit={async (e: any) => {
                if (!e) { return }
                const formData = new FormData(e.currentTarget);
                const fullName = formData.get("username") as string;
                const email = formData.get("email") as string;
                const password = formData.get("password") as string;
                const passConfirm = formData.get("passConfirm") as string;
                if (password !== passConfirm) {
                    showError("Las contraseñas no coinciden");
                    return;
                }
                try {
                    const response = await AuthService.register({ fullName, email, password, passConfirm });
                    if (response.success) {
                        showSuccess("Usuario registrado exitosamente");
                        navigate("/Login");
                    } else {
                        showError("Error: " + response.response);
                    }
                } catch (error) {
                    showError("Error: " + error);
                }
            }}
            redirectText="¿Ya tienes cuenta?"
            redirectLinkText="¡Ingresá acá!"
            redirectUrl="/Login"
        >
            <AuthInput label="Nombre completo" type="text" id="username" />
            <AuthInput label="Correo electrónico" type="email" id="email" />
            <AuthInput label="Contraseña" type="password" id="password" />
            <AuthInput label="Confirmar contraseña" type="password" id="passConfirm" />
        </AuthForm>
    )
}