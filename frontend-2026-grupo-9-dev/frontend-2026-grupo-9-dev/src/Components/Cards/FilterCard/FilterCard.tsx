import * as React from "react";
import { useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { StyledEngineProvider } from "@mui/material/styles";
import "./FIlterCard.css";
import { type BookFilter } from "@Domain/Book";
import Slider from "@mui/material/Slider";
import { TextField } from "@mui/material";
import { InputAdornment } from "@mui/material";
import { UserIcon } from "@phosphor-icons/react";
import { HashIcon } from "@phosphor-icons/react";
import { FadersHorizontalIcon } from "@phosphor-icons/react";
import { XIcon } from "@phosphor-icons/react";
import { BOOK_GENRES } from "@Domain/Book";

interface Props {
  onApply: (filter: BookFilter) => void;
  onClear: () => void;
  isActive: boolean;
}

export default function BookFilter({ onApply, onClear, isActive }: Props) {
  const maxPages = 1200;
  const minPages = 50;

  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const [pageRange, setPageRange] = React.useState<number[]>([50, 1200]);

  const handleChange = (_event: Event, newValue: number[]) => {
    setPageRange(newValue);
  };

  function valuetext(value: number) {
    return `${value}°C`;
  }

  const [desde, setDesde] = useState<Dayjs | null>(dayjs());
  const [hasta, setHasta] = useState<Dayjs | null>(dayjs());

  const [isbn, setIsbn] = useState("");
  const [prestadoPor, setPrestadoPor] = useState("");

  const toggleGenre = (genre: string) =>
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );

  const datePickerSx = {
    "& .MuiInputBase-root": {
      text: "center",
      height: "38px",
      backgroundColor: "#f8fafc",
      borderRadius: "8px",
      borderColor: "#e2e8f0",
      "& fieldset": { borderColor: "#e2e8f0" },
      "&:hover fieldset": { borderColor: "#e2e8f0" },
      "&.Mui-focused fieldset": { borderColor: "#e2e8f0" },
    },
    "& .MuiInputLabel-root": { fontSize: "13px", top: "2px" },
    "& .MuiInputLabel-shrink": { top: "0px" },
  };

  return (
    <StyledEngineProvider injectFirst>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <div className="flex items-start lg:items-center w-full lg:w-fit p-5 lg:pt-15 lg:min-h-full lg:sticky lg:top-[65px] lg:h-[calc(100vh-65px)]">
          <div className="fc">
            {/* GÉNERO */}
            <div className="sec">Género</div>
            {BOOK_GENRES.map((genre) => (
              <div
                key={genre}
                className="cb-row"
                onClick={() => toggleGenre(genre)}
              >
                <div
                  className={`cb-box ${selectedGenres.includes(genre) ? "on" : ""}`}
                >
                  {selectedGenres.includes(genre) && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <span style={{ fontSize: 14, color: "#374151" }}>{genre}</span>
              </div>
            ))}

            <hr className="divider" />

            {/* RANGO DE PÁGINAS */}
            <div className="sec">Rango de páginas</div>
            <div className="range-wrap">
              <Slider
                getAriaLabel={() => "Page range"}
                value={pageRange}
                min={minPages}
                max={maxPages}
                onChange={handleChange}
                valueLabelDisplay="auto"
                step={10}
                getAriaValueText={valuetext}
                sx={{
                  color: "var(--color-button-blue)",
                }}
              />
            </div>

            <hr className="divider" />

            {/* RANGO DE FECHAS - IMPLEMENTACIÓN MUI */}
            <div className="sec">Rango de fechas para reservar</div>
            <div className="flex flex-col gap-5">
              <DatePicker
                label="Desde"
                value={desde}
                onChange={(newValue) => setDesde(newValue)}
                disablePast
                format="DD/MM/YYYY"
                slotProps={{
                  textField: {
                    sx: datePickerSx,
                    variant: "outlined",
                    size: "small",
                  },
                }}
              />
              <DatePicker
                label="Hasta"
                value={hasta}
                onChange={(newValue) => setHasta(newValue)}
                disablePast
                minDate={desde || dayjs()}
                format="DD/MM/YYYY"
                slotProps={{
                  textField: {
                    sx: datePickerSx,
                    variant: "outlined",
                    size: "small",
                  },
                }}
              />
            </div>

            <hr className="divider" />

            {/* DETALLES */}
            <div className="sec">Detalles</div>
            <div className="flex flex-col gap-5 mb-5">
              <TextField
                id="outlined-basic"
                label="ISBN"
                variant="outlined"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "4px",
                  },
                  "& .MuiInputBase-root": {
                    fontFamily: "DM Sans, sans-serif",
                    height: "2.5rem",
                  },
                  "& .MuiInputLabel-root": {
                    fontFamily: "DM Sans, sans-serif",
                    transform: "translate(35px, 8px) scale(1)",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    transform: "translate(14px, -8px) scale(0.75)",
                    backgroundColor: "var(--color-background-card)",
                    padding: "0.2rem",
                  },
                  "& .MuiInputLabel-shrink": {
                    transform: "translate(14px, -8px) scale(0.75)",
                  },
                }}
                InputProps={{
                  notched: false,
                }}
                InputLabelProps={
                  !isbn ?
                    { shrink: false }
                  : { style: { backgroundColor: "#fff" } }
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        sx={{ marginRight: "4px" }}
                      >
                        <HashIcon size={16} />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <TextField
                id="outlined-basic"
                label="Prestado por"
                variant="outlined"
                value={prestadoPor}
                onChange={(e) => setPrestadoPor(e.target.value)}
                sx={{
                  "& .MuiInputBase-input": {
                    paddingLeft: "4px",
                  },
                  "& .MuiInputBase-root": {
                    fontFamily: "DM Sans, sans-serif",
                    height: "2.5rem",
                  },
                  "& .MuiInputLabel-root": {
                    fontFamily: "DM Sans, sans-serif",
                    transform: "translate(35px, 8px) scale(1)",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    transform: "translate(14px, -8px) scale(0.75)",
                    backgroundColor: "var(--color-background-card)",
                    padding: "0.2rem",
                  },
                  "& .MuiInputLabel-shrink": {
                    transform: "translate(14px, -8px) scale(0.75)",
                  },
                }}
                InputProps={{
                  notched: false,
                }}
                InputLabelProps={
                  !prestadoPor ?
                    { shrink: false }
                  : { style: { backgroundColor: "#fff" } }
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        sx={{ marginRight: "4px" }}
                      >
                        <UserIcon size={16} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </div>

            <div className="flex gap-2 mt-1">
              <button
                className="btn-apply flex-1"
                onClick={() => {
                  onApply({
                    genres: selectedGenres,
                    pageRange: { min: pageRange[0], max: pageRange[1] },
                    dateRange: { from: desde!, until: hasta! },
                    isbn,
                    owner: prestadoPor,
                  });
                }}
              >
                <FadersHorizontalIcon size={20} />
                Aplicar Filtros
              </button>

              {isActive && (
                <button
                  className="flex justify-center items-center w-10 bg-[#eb644c] rounded-xl"
                  onClick={() => {
                    setSelectedGenres([]);
                    setPageRange([50, 1200]);
                    setDesde(dayjs());
                    setHasta(dayjs());
                    setIsbn("");
                    setPrestadoPor("");
                    onClear();
                  }}
                  title="Limpiar filtros"
                >
                  <XIcon size={22} weight="bold" />
                </button>
              )}
            </div>
          </div>
        </div>
      </LocalizationProvider>
    </StyledEngineProvider>
  );
}
