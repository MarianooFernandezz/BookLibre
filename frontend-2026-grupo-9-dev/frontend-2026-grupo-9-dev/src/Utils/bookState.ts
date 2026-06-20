const STATE_LABELS: Record<string, string> = {
  EXCELENTE: "Excelente",
  MUY_BUENO: "Muy Bueno",
  BUENO: "Bueno",
  REGULAR: "Regular",
  MALO: "Malo",
};

const STATE_COLORS: Record<string, { bg: string; text: string }> = {
  Excelente: { bg: "#ede9fe", text: "#5b21b6" },
  "Muy Bueno": { bg: "#dbeafe", text: "#1e40af" },
  Bueno: { bg: "#d1fae5", text: "#065f46" },
  Regular: { bg: "#fef3c7", text: "#92400e" },
  Malo: { bg: "#fee2e2", text: "#991b1b" },
};

const DEFAULT_COLOR = STATE_COLORS["Bueno"];

export const formatBookState = (rawState?: string | null): string => {
  if (!rawState) return "—";
  return STATE_LABELS[rawState] ?? rawState;
};

export const getBookStateColors = (rawState?: string | null) => {
  const label = formatBookState(rawState);
  return STATE_COLORS[label] ?? DEFAULT_COLOR;
};