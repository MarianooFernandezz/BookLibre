const GENRE_PALETTE: Array<{ bg: string; text: string }> = [
  { bg: "#ede9fe", text: "#6d28d9" },
  { bg: "#dbeafe", text: "#1e40af" },
  { bg: "#d1fae5", text: "#065f46" },
  { bg: "#fef3c7", text: "#92400e" },
  { bg: "#fee2e2", text: "#991b1b" },
  { bg: "#fce7f3", text: "#9d174d" },
  { bg: "#e0f2fe", text: "#075985" },
  { bg: "#fef2e2", text: "#9a3412" },
  { bg: "#ccfbf1", text: "#115e59" },
  { bg: "#f3e8ff", text: "#6b21a8" },
];

const hashString = (str: string): number => {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return Math.abs(hash);
};

export const getGenreColors = (genre?: string | null) => {
  if (!genre) return GENRE_PALETTE[0];
  const index = hashString(genre.toLowerCase().trim()) % GENRE_PALETTE.length;
  return GENRE_PALETTE[index];
};
