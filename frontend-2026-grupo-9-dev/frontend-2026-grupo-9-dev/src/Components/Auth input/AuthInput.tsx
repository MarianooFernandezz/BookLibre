import "./AuthInput.css"

type AuthInputProps = {
    label: string;
    type: string;
    id: string;
}

export const AuthInput = ({ label, type, id }: AuthInputProps) => {
    return (
        <div className="form-item-container">
            <label className="font-bold" htmlFor={id}>{label}</label>
            <input type={type} id={id} name={id} />
        </div>
    )
}