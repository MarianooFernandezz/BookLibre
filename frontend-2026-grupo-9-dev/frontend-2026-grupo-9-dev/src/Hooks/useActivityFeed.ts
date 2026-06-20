import { useEffect } from "react"
import { toasts } from "@Components/Toast/toastStore"
import { API_URL } from "@Service/Config"

type ActivityEvent = {
    tipoEvento: string
    titulo: string
    descripcion: string
}

export const useActivityFeed = () => {
    useEffect(() => {
        const es = new EventSource(`${API_URL}/activity/sse`)

        es.onmessage = (e: MessageEvent) => {
            const data = JSON.parse(e.data) as ActivityEvent
            const type = data.tipoEvento === "LIBRO_NUEVO" ? "info" : "success"
            toasts.push(data.descripcion, { type, duration: 10000 })
        }

        es.onerror = () => es.close()

        return () => es.close()
    }, [])
}
