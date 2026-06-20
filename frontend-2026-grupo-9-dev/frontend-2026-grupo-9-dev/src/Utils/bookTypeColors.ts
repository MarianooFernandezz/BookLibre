const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  "Libro Común":     { bg: "#fef3c7", text: "#92400e" },
  "Con Dedicatoria": { bg: "#fce7f3", text: "#9d174d" },
  "Con dedicatoria": { bg: "#fce7f3", text: "#9d174d" },
  "Coleccionable":   { bg: "#ede9fe", text: "#6d28d9" },
};

const DEFAULT_COLOR = { bg: "#e5e7eb", text: "#374151" };

export const getBookTypeColors = (type?: string | null) => {
  if (!type) return DEFAULT_COLOR;
  return TYPE_COLORS[type] ?? DEFAULT_COLOR;
};
