import { toast } from "react-toastify"

export type Toast = {
  id: number
  message: string
  type?: "error" | "info" | "success"
  duration?: number
}

export const toasts = {
  push(message: string, opts: Partial<Omit<Toast, "id">> = {}) {
    const { type = "info", duration = 3000 } = opts
    toast[type](message, { autoClose: duration })
  },
}
