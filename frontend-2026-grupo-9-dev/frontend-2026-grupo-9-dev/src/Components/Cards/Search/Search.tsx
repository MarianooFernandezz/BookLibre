import { TextField } from "@mui/material";
import { Autocomplete } from "@mui/material";
import { useState } from "react";

interface Props {
  bookName: string;
  onBookNameChange: (value: string) => void;
  onSearch: () => void;
}

const HISTORY_KEY = "search_history";
const MAX_HISTORY = 10;

const getHistory = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
  } catch {
    return [];
  }
};

const saveToHistory = (term: string) => {
  if (!term.trim()) return;
  const prev = getHistory().filter((h) => h !== term);
  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify([term, ...prev].slice(0, MAX_HISTORY)),
  );
};

export const Search = ({ bookName, onBookNameChange, onSearch }: Props) => {
  const [history, setHistory] = useState<string[]>(getHistory);

  const handleSearch = () => {
    saveToHistory(bookName);
    setHistory(getHistory());
    onSearch();
  };

  return (
    <div className="flex justify-center ">
      <div className="bg-(--color-background-card) rounded-2xl p-8 shadow-sm  w-full max-w-8xl mx-auto">
        <h1 className="text-2xl font-bold text-(--color-text-black) mb-1">
          Encuentra tu próxima lectura
        </h1>
        <p className="text-(--color-text-grey) text-sm mb-5">
          Explora miles de libros disponibles para préstamo en nuestra
          comunidad.
        </p>
        <div className="flex gap-2 items-center">
          <div className="flex items-center gap-2 flex-1 border border-(--color-border-light-grey) rounded-xl px-3 py-2 bg-gray-50 w-40">
            <Autocomplete
              options={history}
              inputValue={bookName}
              sx={{ width: "100%" }}
              onInputChange={(_, value) => onBookNameChange(value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              renderInput={(params) => (
                <TextField {...params} label="Buscar..." variant="standard" />
              )}
            />
          </div>

          <button
            className="bg-(--color-button-blue) hover:bg-(--color-button-dark-blue) transition-colors text-white text-sm font-medium px-5 rounded-xl h-12"
            onClick={onSearch}
          >
            Buscar
          </button>
        </div>
      </div>
    </div>
  );
};
