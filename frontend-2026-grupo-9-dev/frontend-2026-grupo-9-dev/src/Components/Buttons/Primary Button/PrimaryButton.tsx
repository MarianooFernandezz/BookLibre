import "./PrimaryButton.css"

type PrimaryButtonProps = {
    text: string,
    onClick: () => void,
}

export const PrimaryButton = ({ text, onClick }: PrimaryButtonProps) => {
    return (
        <button className="primary-button font-bold" onClick={onClick}>{text}</button>
    )
}