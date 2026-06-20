import axios from "axios";
import { GRAPHQL_URL, TOKEN_KEY } from "./Config";

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

// Primitivo unico para queries GraphQL.
// - Adjunta el Bearer token desde localStorage (no depende del interceptor global).
// - Centraliza el manejo de errores: errors[] del servidor o data vacia tiran throw.
// - Tipa la respuesta por generico para que el caller no tenga que castear.
export const graphqlQuery = async <T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> => {
  const token = localStorage.getItem(TOKEN_KEY);
  const response = await axios.post<GraphQLResponse<T>>(
    GRAPHQL_URL,
    { query, variables },
    { headers: token ? { Authorization: `Bearer ${token}` } : {} },
  );
  if (response.data.errors?.length) {
    throw new Error(response.data.errors.map((e) => e.message).join(", "));
  }
  if (!response.data.data) {
    throw new Error("Respuesta GraphQL vacia");
  }
  return response.data.data;
};

// Wrapper como objeto para callers que prefieren la forma graphqlClient.query(...).
// Delega en graphqlQuery — single source of truth, no hay logica duplicada.
export const graphqlClient = {
  query: graphqlQuery,
};
