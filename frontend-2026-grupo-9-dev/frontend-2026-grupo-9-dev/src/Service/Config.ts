const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

export const API_URL = `${BASE_URL}/api`;
export const GRAPHQL_URL = `${BASE_URL}/graphql`;
export const TOKEN_KEY = "token";
export const REFRESH_TOKEN_KEY = "refresh_token";
