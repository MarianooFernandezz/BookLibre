import { useState } from "react";
import { bookService } from "@Service/Book.service";
import { showError } from "@Utils/Error";
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { StyledEngineProvider } from "@mui/material/styles";
import dayjs, { Dayjs } from "dayjs";
import {
  type BookCreateDTO,
  BOOK_TYPES,
  BOOK_GENRES,
  BOOK_LANGUAGES,
} from "@Domain/Book";

interface AddBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookAdded: () => void;
  userId: number;
}

const INITIAL_FORM: BookCreateDTO = {
  title: "",
  type: "Común",
  description: "",
  genre: "",
  author: "",
  totalPages: "",
  isbn: "",
  language: "Español",
  publicationDate: dayjs(),
  state: "EXCELENTE",
  editorial: "",
  imgUrl: "",
};

const BOOK_STATES = ["EXCELENTE", "MUY_BUENO", "BUENO", "REGULAR", "MALO"];
const STATE_LABELS: Record<string, string> = {
  EXCELENTE: "Excelente",
  MUY_BUENO: "Muy bueno",
  BUENO: "Bueno",
  REGULAR: "Regular",
  MALO: "Malo",
};

const LANG_MAP: Record<string, string> = {
  "/languages/spa": "Español",
  "/languages/eng": "Inglés",
  "/languages/fre": "Francés",
  "/languages/fra": "Francés",
  "/languages/por": "Portugués",
  "/languages/ger": "Alemán",
  "/languages/deu": "Alemán",
  "/languages/ita": "Italiano",
  "/languages/jpn": "Japonés",
  "/languages/chi": "Chino",
  "/languages/zho": "Chino",
  "/languages/rus": "Ruso",
  "/languages/ara": "Árabe",
  "/languages/dut": "Neerlandés",
  "/languages/nld": "Neerlandés",
  "/languages/kor": "Coreano",
  "/languages/pol": "Polaco",
  "/languages/swe": "Sueco",
};

const GENRE_KEYWORDS: [string[], string][] = [
  [
    [
      "science fiction", "sci-fi", "scifi", "ciencia ficcion", "ciencia ficción",
      "ficção científica", "ficcao cientifica", "cyberpunk", "space opera",
      "dystopia", "distopia", "dystopian", "alien", "extraterrestrial", "robot",
      "artificial intelligence", "time travel", "futuristic", "android",
      "spaceship", "interstellar", "post-apocalyptic", "posthuman",
      "virtual reality", "genetic engineering", "nanotechnology", "biopunk",
      "solarpunk", "steampunk", "speculative fiction",
    ],
    "Ciencia Ficción",
  ],
  [
    [
      "romance", "love story", "romantic", "amor", "amore", "amour",
      "love interest", "passion", "heartwarming", "enamorado", "enamorada",
      "wedding", "relationship", "dating", "courtship", "lovers", "beso",
      "chick lit", "contemporary romance", "historical romance",
      "paranormal romance", "erotic", "sentimental",
    ],
    "Romance",
  ],
  [
    [
      "drama", "theatrical", "family drama", "social drama", "tragedy",
      "conflict", "struggle", "grief", "loss", "redemption", "suffering",
      "human condition", "social issues", "psychological", "emotional",
      "coming of age", "bildungsroman", "slice of life", "domestic fiction",
      "war fiction", "historical fiction", "political fiction",
    ],
    "Drama",
  ],
  [
    [
      "self-help", "self help", "autoayuda", "personal development",
      "motivational", "leadership", "productivity", "mindset", "habits",
      "success", "goals", "growth", "wellbeing", "happiness", "meditation",
      "resilience", "coaching", "empowerment", "entrepreneurship",
      "finance", "psychology", "mental health", "spirituality", "mindfulness",
      "stoicism", "positive thinking", "communication skills",
    ],
    "Autoayuda",
  ],
  [
    [
      "design", "diseño", "graphic design", "typography", "illustration",
      "architecture", "art direction", "branding", "visual design",
      "user experience", "ux", "ui", "product design", "fashion design",
      "industrial design", "creative", "layout", "color theory", "packaging",
      "motion design", "web design", "photography",
    ],
    "Diseño",
  ],
  [
    [
      "classic", "clásica", "clasica", "literary fiction", "literature",
      "19th century", "18th century", "victorian", "renaissance",
      "ancient", "mythology", "epic", "poetry", "canonical", "masterpiece",
      "medieval", "baroque", "enlightenment", "antiquity", "greek",
      "roman literature", "golden age", "siglo de oro", "obra maestra",
      "world literature", "nobel", "prize winner",
    ],
    "Literatura Clásica",
  ],
];

const mapSubjectsToGenre = (subjects: string[]): string => {
  const flat = subjects.join(" ").toLowerCase();
  for (const [keywords, genre] of GENRE_KEYWORDS) {
    if (keywords.some((kw) => flat.includes(kw))) return genre;
  }
  return "";
};

const extractText = (value: any): string =>
  typeof value === "string" ? value : (value?.value ?? "");

const mapOpenLibraryToForm = (data: any): Partial<BookCreateDTO> => {
  const partial: Partial<BookCreateDTO> = {};
  if (data.title) partial.title = data.title;
  if (data.publishers?.[0]) partial.editorial = data.publishers[0];
  if (data.number_of_pages) partial.totalPages = data.number_of_pages;
  if (data.covers?.[0])
    partial.imgUrl = `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`;
  if (data.languages?.[0]?.key)
    partial.language = LANG_MAP[data.languages[0].key] ?? "Español";
  if (data.publish_date) {
    const parsed = dayjs(data.publish_date);
    partial.publicationDate =
      parsed.isValid() ? parsed : dayjs(`${data.publish_date}-01-01`);
  }
  if (data.description) partial.description = extractText(data.description);
  return partial;
};

const validate = (data: BookCreateDTO): string | null => {
  if (!data.title.trim()) return "El título es obligatorio";
  if (!data.author.trim()) return "El autor es obligatorio";
  if (!data.genre) return "El género es obligatorio";
  if (!data.description.trim()) return "La descripción es obligatoria";
  if (!data.isbn.trim()) return "El ISBN es obligatorio";
  if (!/^\d{10}(\d{3})?$/.test(data.isbn.replace(/-/g, "")))
    return "El ISBN debe tener 10 o 13 dígitos";
  if (!data.totalPages || Number(data.totalPages) <= 0)
    return "El número de páginas debe ser mayor a 0";
  if (!data.publicationDate) return "La fecha de publicación es obligatoria";
  if (!data.editorial.trim()) return "La editorial es obligatoria";
  if (!data.imgUrl.trim()) return "La URL de imagen es obligatoria";
  return null;
};

export const AddBookModal = ({
  isOpen,
  onClose,
  onBookAdded,
  userId,
}: AddBookModalProps) => {
  const [form, setForm] = useState<BookCreateDTO>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [isbnLoading, setIsbnLoading] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "totalPages" ?
          value === "" ?
            ""
          : Number(value)
        : value,
    }));
  };

  const handleDateChange = (newValue: Dayjs | null) => {
    setForm((prev) => ({
      ...prev,
      publicationDate: newValue,
    }));
  };

  const datePickerSx = {
    "& .MuiInputBase-root": {
      height: "38px",
      backgroundColor: "#f8fafc",
      borderRadius: "8px",
      borderColor: "#e2e8f0",
      fontFamily: "DM Sans, sans-serif",
      "& fieldset": { borderColor: "#e2e8f0" },
      "&:hover fieldset": { borderColor: "#e2e8f0" },
      "&.Mui-focused fieldset": { borderColor: "#e2e8f0" },
    },
    "& .MuiInputBase-input": {
      fontFamily: "DM Sans, sans-serif",
    },
    "& .MuiInputLabel-root": {
      fontFamily: "DM Sans, sans-serif",
    },
  };

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setStep(1);
    onClose();
  };

  const handleIsbnLookup = async () => {
    const isbn = form.isbn.replace(/-/g, "");
    if (!/^\d{10}(\d{3})?$/.test(isbn)) {
      showError("El ISBN debe tener 10 o 13 dígitos");
      return;
    }
    setIsbnLoading(true);
    try {
      const isbnRes = await fetch(
        `https://openlibrary.org/isbn/${isbn}.json`,
      );
      const isbnData = await isbnRes.json();
      if (isbnData.error === "notfound") {
        showError("ISBN no encontrado. Verifique el número ingresado");
        return;
      }

      const partial = mapOpenLibraryToForm(isbnData);

      if (isbnData.works?.[0]?.key) {
        const worksRes = await fetch(
          `https://openlibrary.org${isbnData.works[0].key}.json`,
        );
        const worksData = await worksRes.json();

        if (worksData.description && !partial.description)
          partial.description = extractText(worksData.description);

        if (worksData.subjects?.length) {
          const genre = mapSubjectsToGenre(worksData.subjects);
          if (genre) partial.genre = genre;
        }

        if (!partial.genre && partial.description) {
          const genre = mapSubjectsToGenre([partial.description]);
          if (genre) partial.genre = genre;
        }

        if (worksData.authors?.[0]?.author?.key) {
          const authorRes = await fetch(
            `https://openlibrary.org${worksData.authors[0].author.key}.json`,
          );
          const authorData = await authorRes.json();
          if (authorData.name) partial.author = authorData.name;
        }
      }

      setForm((prev) => ({ ...prev, ...partial }));
      setStep(2);
    } catch {
      showError("Error al consultar el ISBN. Intente nuevamente");
    } finally {
      setIsbnLoading(false);
    }
  };

  const handleNext = () => {
    const stepTwoError =
      !form.title.trim() ? "El título es obligatorio"
      : !form.author.trim() ? "El autor es obligatorio"
      : !form.genre ? "El género es obligatorio"
      : !form.description.trim() ? "La descripción es obligatoria"
      : null;
    if (stepTwoError) {
      showError(stepTwoError);
      return;
    }
    setStep(3);
  };

  const handleSubmit = async () => {
    const errorMsg = validate(form);
    if (errorMsg) {
      showError(errorMsg);
      return;
    }

    setLoading(true);
    try {
      await bookService.create(userId, {
        ...form,
        totalPages: Number(form.totalPages),
      });
      onBookAdded();
      handleClose();
    } catch (e) {
      showError(e);
    } finally {
      setLoading(false);
    }
  };

  const stepLabel =
    step === 1 ? "Paso 1 de 3 — ISBN del libro"
    : step === 2 ? "Paso 2 de 3 — Información básica"
    : "Paso 3 de 3 — Detalles del libro";

  const Spinner = () => (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      />
    </svg>
  );

  return (
    <>
      {/* Backdrop */}
      <StyledEngineProvider injectFirst>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            <div
              className="relative w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
              style={{
                background: "var(--color-background-card, #fff)",
                border: "1px solid var(--color-border-light-grey, #e5e7eb)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top accent bar */}
              <div
                className="h-1 w-full"
                style={{ background: "var(--color-button-blue, #3b82f6)" }}
              />

              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-5 pb-4">
                <div>
                  <h2
                    className="text-xl font-semibold"
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      color: "var(--color-text-black, #111)",
                    }}
                  >
                    Agregar libro
                  </h2>
                  <p
                    className="text-sm mt-0.5"
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      color: "var(--color-text-grey, #6b7280)",
                    }}
                  >
                    {stepLabel}
                  </p>
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                  style={{ color: "var(--color-text-grey, #6b7280)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Step indicator */}
              <div className="px-6 pb-4 flex gap-2">
                {([1, 2, 3] as const).map((s) => (
                  <div
                    key={s}
                    className="h-1 flex-1 rounded-full transition-all"
                    style={{
                      background:
                        step >= s ?
                          "var(--color-button-blue, #3b82f6)"
                        : "var(--color-border-light-grey, #e5e7eb)",
                    }}
                  />
                ))}
              </div>

              {/* Form body */}
              <div
                className="px-6 pb-2 max-h-[60vh] overflow-y-auto"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {step === 1 ?
                  <div className="flex flex-col gap-4">
                    <p
                      className="text-sm"
                      style={{
                        fontFamily: "DM Sans, sans-serif",
                        color: "var(--color-text-grey, #6b7280)",
                      }}
                    >
                      Ingresá el ISBN del libro y completaremos los datos
                      automáticamente.
                    </p>
                    <TextField
                      name="isbn"
                      label="ISBN"
                      placeholder="Ej: 9788422616337"
                      variant="outlined"
                      value={form.isbn}
                      onChange={handleChange}
                      size="small"
                      sx={{
                        marginTop: "0.4rem",
                        "& .MuiInputLabel-root": {
                          fontFamily: "DM Sans, sans-serif",
                        },
                      }}
                      slotProps={{
                        htmlInput: {
                          inputMode: "numeric",
                          style: { fontFamily: "DM Sans, sans-serif" },
                        },
                      }}
                    />
                  </div>
                : step === 2 ?
                  <div className="flex flex-col gap-4">
                    <TextField
                      name="title"
                      label="Titulo"
                      placeholder="Ej: El Señor de los Anillos"
                      variant="outlined"
                      value={form.title}
                      onChange={handleChange}
                      size="small"
                      sx={{
                        marginTop: "0.4rem",
                        "& .MuiInputLabel-root": {
                          fontFamily: "DM Sans, sans-serif",
                        },
                      }}
                      slotProps={{
                        htmlInput: {
                          style: { fontFamily: "DM Sans, sans-serif" },
                        },
                      }}
                    />

                    <TextField
                      name="author"
                      label="Autor"
                      placeholder="Ej: J.R.R. Tolkien"
                      variant="outlined"
                      value={form.author}
                      onChange={handleChange}
                      size="small"
                      sx={{
                        "& .MuiInputLabel-root": {
                          fontFamily: "DM Sans, sans-serif",
                        },
                      }}
                      slotProps={{
                        htmlInput: {
                          style: { fontFamily: "DM Sans, sans-serif" },
                        },
                      }}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormControl
                        variant="standard"
                        sx={{ m: 1, minWidth: 120 }}
                      >
                        <InputLabel
                          id="genre-label"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-grey-dark)",
                          }}
                        >
                          Género
                        </InputLabel>
                        <Select
                          labelId="genre-label"
                          name="genre"
                          value={form.genre}
                          label="Género"
                          onChange={handleChange as any}
                          size="small"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-black)",
                          }}
                        >
                          {BOOK_GENRES.map((key) => (
                            <MenuItem
                              key={key}
                              value={key}
                              sx={{
                                fontFamily: "DM Sans, sans-serif",
                                color: "var(--color-text-grey-dark)",
                              }}
                            >
                              {key}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      <FormControl
                        variant="standard"
                        sx={{ m: 1, minWidth: 120 }}
                      >
                        <InputLabel
                          id="type-label"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-grey-dark)",
                          }}
                        >
                          Tipo
                        </InputLabel>
                        <Select
                          labelId="type-label"
                          name="type"
                          value={form.type}
                          label="Tipo"
                          onChange={handleChange as any}
                          size="small"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-black)",
                          }}
                        >
                          {BOOK_TYPES.map((key) => (
                            <MenuItem
                              key={key}
                              value={key}
                              sx={{
                                fontFamily: "DM Sans, sans-serif",
                                color: "var(--color-text-grey-dark)",
                              }}
                            >
                              {key}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </div>

                    <Field label="Descripción">
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Breve sinopsis o descripción del libro..."
                        rows={3}
                        style={{ resize: "vertical" }}
                      />
                    </Field>
                  </div>
                : <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <TextField
                        name="totalPages"
                        type="number"
                        label="Páginas"
                        placeholder="Ej: 310"
                        variant="outlined"
                        value={form.totalPages}
                        onChange={handleChange}
                        size="small"
                        sx={{
                          marginTop: "0.4rem",
                          "& .MuiInputLabel-root": {
                            fontFamily: "DM Sans, sans-serif",
                          },
                        }}
                        slotProps={{
                          htmlInput: {
                            style: { fontFamily: "DM Sans, sans-serif" },
                          },
                        }}
                      />

                      <FormControl
                        variant="standard"
                        sx={{ m: 1, minWidth: 120 }}
                      >
                        <InputLabel
                          id="language-label"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-grey-dark)",
                          }}
                        >
                          Idioma
                        </InputLabel>
                        <Select
                          labelId="language-label"
                          name="language"
                          value={form.language}
                          onChange={handleChange as any}
                          size="small"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-black)",
                          }}
                        >
                          {BOOK_LANGUAGES.map((key) => (
                            <MenuItem
                              key={key}
                              value={key}
                              sx={{
                                fontFamily: "DM Sans, sans-serif",
                                color: "var(--color-text-grey-dark)",
                              }}
                            >
                              {key}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormControl
                        variant="standard"
                        sx={{ m: 1, minWidth: 120 }}
                      >
                        <InputLabel
                          id="state-label"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-grey-dark)",
                          }}
                        >
                          Estado
                        </InputLabel>
                        <Select
                          labelId="state-label"
                          name="state"
                          value={form.state}
                          onChange={handleChange as any}
                          size="small"
                          sx={{
                            fontFamily: "DM Sans, sans-serif",
                            color: "var(--color-text-black)",
                          }}
                        >
                          {BOOK_STATES.map((key) => (
                            <MenuItem
                              key={key}
                              value={key}
                              sx={{
                                fontFamily: "DM Sans, sans-serif",
                                color: "var(--color-text-grey-dark)",
                              }}
                            >
                              {STATE_LABELS[key]}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      <TextField
                        name="editorial"
                        label="Editorial"
                        placeholder="Ej: Minotauro"
                        variant="outlined"
                        value={form.editorial}
                        onChange={handleChange}
                        size="small"
                        sx={{
                          "& .MuiInputLabel-root": {
                            fontFamily: "DM Sans, sans-serif",
                          },
                        }}
                        slotProps={{
                          htmlInput: {
                            style: { fontFamily: "DM Sans, sans-serif" },
                          },
                        }}
                      />
                    </div>

                    <DatePicker
                      name="publicationDate"
                      label="Fecha de publicacion"
                      value={form.publicationDate}
                      onChange={handleDateChange}
                      format="DD/MM/YYYY"
                      slotProps={{
                        textField: {
                          sx: datePickerSx,
                          variant: "outlined",
                          size: "small",
                        },
                        layout: {
                          sx: {
                            "& .MuiTypography-root": {
                              fontFamily: "DM Sans, sans-serif",
                            },
                            "& .MuiPickersDay-root": {
                              fontFamily: "DM Sans, sans-serif",
                            },
                            "& .MuiDayCalendar-weekDayLabel": {
                              fontFamily: "DM Sans, sans-serif",
                            },
                          },
                        },
                      }}
                    />

                    <TextField
                      name="imgUrl"
                      label="URL de imagen"
                      placeholder="https://..."
                      variant="outlined"
                      value={form.imgUrl}
                      onChange={handleChange}
                      size="small"
                      sx={{
                        marginTop: "0.4rem",
                        "& .MuiInputLabel-root": {
                          fontFamily: "DM Sans, sans-serif",
                        },
                      }}
                      slotProps={{
                        htmlInput: {
                          style: { fontFamily: "DM Sans, sans-serif" },
                        },
                      }}
                    />
                  </div>
                }
              </div>

              {/* Footer */}
              <div
                className="flex justify-between items-center px-6 py-4 mt-2"
                style={{
                  borderTop:
                    "1px solid var(--color-border-light-grey, #e5e7eb)",
                }}
              >
                {step === 1 ?
                  <button
                    onClick={handleClose}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      color: "var(--color-text-grey, #6b7280)",
                      background: "transparent",
                      border:
                        "1px solid var(--color-border-light-grey, #e5e7eb)",
                    }}
                  >
                    Cancelar
                  </button>
                : <button
                    onClick={() =>
                      setStep((prev) => (prev === 3 ? 2 : 1) as 1 | 2)
                    }
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      color: "var(--color-text-grey, #6b7280)",
                      background: "transparent",
                      border:
                        "1px solid var(--color-border-light-grey, #e5e7eb)",
                    }}
                  >
                    ← Atrás
                  </button>
                }

                {step === 1 ?
                  <button
                    onClick={handleIsbnLookup}
                    disabled={isbnLoading}
                    className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      background: "var(--color-button-blue, #3b82f6)",
                    }}
                  >
                    {isbnLoading && <Spinner />}
                    {isbnLoading ? "Buscando..." : "Siguiente →"}
                  </button>
                : step === 2 ?
                  <button
                    onClick={handleNext}
                    className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      background: "var(--color-button-blue, #3b82f6)",
                    }}
                  >
                    Siguiente →
                  </button>
                : <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      background: "var(--color-button-blue, #3b82f6)",
                    }}
                  >
                    {loading && <Spinner />}
                    {loading ? "Guardando..." : "Agregar libro"}
                  </button>
                }
              </div>
            </div>
          </div>
        </LocalizationProvider>
      </StyledEngineProvider>
    </>
  );
};

/* ── Reusable field wrapper ── */
const Field = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1">
    <label
      className="text-xs font-medium"
      style={{
        fontFamily: "DM Sans, sans-serif",
        color: "var(--color-text-grey-dark, #374151)",
      }}
    >
      {label}
    </label>
    <div
      style={{
        fontFamily: "DM Sans, sans-serif",
      }}
      className="[&>input]:w-full [&>input]:px-3 [&>input]:py-2 [&>input]:rounded-lg [&>input]:text-sm [&>input]:outline-none [&>input]:transition-all
        [&>select]:w-full [&>select]:px-3 [&>select]:py-2 [&>select]:rounded-lg [&>select]:text-sm [&>select]:outline-none [&>select]:transition-all [&>select]:cursor-pointer
        [&>textarea]:w-full [&>textarea]:px-3 [&>textarea]:py-2 [&>textarea]:rounded-lg [&>textarea]:text-sm [&>textarea]:outline-none [&>textarea]:transition-all
        [&>*]:border [&>*]:border-(--color-border-light-grey) [&>*]:bg-(--color-background) [&>*]:text-(--color-text-black)
        [&>*:focus]:border-(--color-button-blue) [&>*:focus]:ring-2 [&>*:focus]:ring-(--color-button-blue)/20"
    >
      {children}
    </div>
  </div>
);
