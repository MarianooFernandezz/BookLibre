import { type Role } from "@Domain/User";

export const roleLabel = (types: Role[] | null) =>
  !types?.length ?
    "Usuario"
  : types.map((t) => (t === "READER" ? "Lector" : "Publicador")).join(" / ");
