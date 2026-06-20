import { ToastContainer as RTToastContainer, Slide } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "./Toast.css"

export function ToastContainer() {
  return (
    <div data-testid="toast">
      <RTToastContainer
        position="bottom-right"
        transition={Slide}
        closeButton={false}
        hideProgressBar
      />
    </div>
  )
}
