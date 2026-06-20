import { toasts } from "@Components/Toast/toastStore";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getErrorMessage = (error: any): string => {
  if (typeof error === "string") {
    return error;
  }

  if (error.response) {
    const { status, data } = error.response;

    // errores específicos
    if (status === 400 || status === 401) {
      return data?.message ?? error.message;
    }

    if (status === 403) {
      return "Error 403: Debes ser publicador para realizar esta acción";
    }

    if (status >= 400) {
      if (typeof data === "string" && data.length > 0) return data;
      if (typeof data === "object" && data?.message) return data.message;

      return `Error ${status}: El servidor devolvió una respuesta inesperada.`;
    }
  }

  if (error.code === "ERR_NETWORK") {
    return "Error de conexión con el servidor.";
  }

  if (error.message) {
    return error.message;
  }

  return "Error desconocido";
};

export const showError = (error: unknown) => {
  console.info(error);
  toasts.push(`${getErrorMessage(error)}`, { type: "error" });
};

export const showSuccess = (message: string) => {
  toasts.push(`${message}`, { type: "success" });
};
