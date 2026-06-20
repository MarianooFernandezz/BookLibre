import "./AuthForm.css"
import type { ReactNode } from "react"
import { PrimaryButton } from "@Components/Buttons/Primary Button/PrimaryButton"
import { useNavigate } from "react-router-dom"

interface AuthFormProps {
    LogoIcon: React.ElementType;
    title?: string;
    subtitle?: string;
    buttonText: string;
    onSubmit: (e?: React.FormEvent<HTMLFormElement>) => void;
    children: ReactNode;
    redirectText: string;
    redirectLinkText: string;
    redirectUrl: string;
}

export const AuthForm = ({
    LogoIcon,
    title = "Book Libre",
    subtitle = "Por favor ingresá tus datos para continuar leyendo",
    buttonText,
    onSubmit,
    children,
    redirectText,
    redirectLinkText,
    redirectUrl
}: AuthFormProps) => {
    const navigate = useNavigate();

    return (
        <div className="auth-wrapper w-full min-h-screen p-4">
            <div className="auth-container w-full max-w-md">
                <div className="auth-intro-container w-full">
                    <LogoIcon className="auth-logo" size={48} />
                    <h2 className="auth-title">{title}</h2>
                    <p className="auth-subtitle">{subtitle}</p>
                </div>
                <div className="auth-form-container w-full">
                    <form className="auth-form" onSubmit={(e) => {
                        e.preventDefault();
                        onSubmit(e);
                    }}>
                        {children}
                        <PrimaryButton text={buttonText} onClick={() => { }} />
                        <p className="auth-register-link">
                            {redirectText} <a className="cursor-pointer font-bold text-blue-600 hover:text-blue-800" onClick={() => navigate(redirectUrl)}>{redirectLinkText}</a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}