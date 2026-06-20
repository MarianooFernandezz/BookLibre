import { useEffect, useState, useCallback, type ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { bookService } from "@Service/Book.service";
import {
  InputField,
  formFields,
  TextAreaField,
  SelectField
} from "@Components/Form-input/Form_Input";
import { CoverUpload } from "@Components/Form-input/Upload_Cover";
import { toasts } from "@Components/Toast/toastStore";
import type {
  FormBookState,
  BookTypeStrategy,
  BookGenre,
  BookLanguage,
  BookState,
} from "@Domain/Book";

import "./Edicion_Libro.css";

export const Edicion_Libro = () => {
  const [form_book, set_form_book] = useState<FormBookState>({
    title: "",
    type: "" as BookTypeStrategy,
    genre: "" as BookGenre,
    author: "",
    language: "" as BookLanguage,
    state: "" as BookState,
    editorial: "",
    publicationDate: "",
    totalPages: 0,
    isbn: "",
    description: "",
    imgUrl: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    set_form_book((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const { id } = useParams<{ id: string }>();
  const [, set_loading] = useState(false);
  const [coverImage, setCoverImage] = useState<File | string | null>(null);
  const navigate = useNavigate();

  //conversor de imagen
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };
  //

  //resetear imagen
  const [resetKey, setResetKey] = useState(0);
  //

  // strategy del tipo de objeto de libro
  const TYPE_MAP: Record<string, BookTypeStrategy> = {
    "Libro Común": "Común",
    "Con Dedicatoria": "Con dedicatoria",
    "Coleccionable": "Coleccionable",
  };

  const parseBookType = (rawType: any): BookTypeStrategy => {
    if (!rawType) return "Común"; 
    
    const typeName = typeof rawType === 'object' ? rawType.typeName : rawType;
    
    return TYPE_MAP[typeName] || "Común";
  };
  //

    const parseStateToFrontend = (rawState: any): BookState => {
      if (!rawState) return "Bueno";
      const STATE_MAP: Record<string, BookState> = {
        "EXCELENTE": "Excelente",
        "MUY_BUENO": "Muy Bueno",
        "BUENO": "Bueno",
        "MALO": "Malo",
        "REGULAR": "Regular"
      };
      return STATE_MAP[rawState] || "Bueno";
    };
  
    const formatStateToBackend = (state: string): string => {
      if (!state) return "BUENO";
      return state.toUpperCase().replace(" ", "_"); 
    };

  const fetchear_book = useCallback(async () => {
    try {
      set_loading(true);

      setCoverImage(null); 
      setResetKey(prev => prev + 1);

      const book_to_edit = await bookService.getById(String(id));

      set_form_book({
        title: book_to_edit.title || "",
        type: parseBookType(book_to_edit.type),
        genre: book_to_edit.genre || "",
        author: book_to_edit.author || "",
        language: book_to_edit.language || "",
        state: parseStateToFrontend(book_to_edit.state),
        editorial: book_to_edit.editorial || "",
        publicationDate: book_to_edit.publicationDate || "",
        totalPages: Number(book_to_edit.totalPages) || 0, 
        isbn: book_to_edit.isbn || "",
        description: book_to_edit.description || "",
        imgUrl: book_to_edit.imgUrl || "",
      });
    } catch (e) {
      toasts.push("No se pudo cargar los datos del libro a editar", { type: "info" });
    } finally {
      set_loading(false);
    }
  }, [id]);

  useEffect(() => {
      if (id) {fetchear_book();}
  }, [id, fetchear_book]);

  const edit_book = async () => {
    try {
      set_loading(true);

      let finalImgUrl = form_book.imgUrl;

      if (typeof coverImage === "string") {
        finalImgUrl = coverImage;
      } else if (coverImage instanceof File) {
        finalImgUrl = await fileToBase64(coverImage);
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const book_to_update: any = {
        title: form_book.title,
        type: form_book.type,
        genre: form_book.genre,
        language: form_book.language,
        editorial: form_book.editorial,
        totalPages: form_book.totalPages,
        author: form_book.author,
        state: formatStateToBackend(form_book.state),
        publicationDate: form_book.publicationDate,
        isbn: form_book.isbn,
        imgUrl: finalImgUrl,
        description: form_book.description,
      };

      await bookService.updateBook(String(id), book_to_update);
      await fetchear_book();
      toasts.push("Libro editado correctamente", { type: "success" });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      console.error(e);
      if (e.response && e.response.data && e.response.data.message) {
        toasts.push(e.response.data.message, { type: "error" });
      } else {
        toasts.push("Error al guardar los cambios", { type: "error" });
      }
    }
  };

  return (
    <>
    <div className="bg-[#F8F9FA] min-h-screen p-6 md:p-10 font-sans text-slate-800 flex flex-col items-center">
      <div className="w-full max-w-5xl">
        <div className="mb-8 w-full">
          <div className="text-sm text-slate-500 mb-6 flex items-center gap-2 font-medium">
            <span 
              className="cursor-pointer hover:text-slate-800 transition-colors" 
              onClick={() => navigate('/Home')}
            >
              Mis Libros
            </span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-800 font-bold">Editar Detalles</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1A202C] tracking-tight mb-2">
            Editar Detalles del Libro
          </h1>
          <p className="text-slate-500">
            Actualiza la información de tu libro listado para ayudar a los lectores a encontrarlo.
          </p>
        </div>
        <div className="card lg:card-side bg-base-100 shadow-xl border-2 border-base-300 card-edicion-libro">
          <div className="card-body lg:w-1/3 flex items-center justify-center lg:border-r border-base-200">
            <CoverUpload
              key={resetKey}
              initialImage={form_book.imgUrl}
              onImageChange={(image) => setCoverImage(image)}
            />
          </div>
          <div className="card-body">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formFields.map((field) => {
                if (field.type === "select") {
                  return (
                    <SelectField
                      key={field.name}
                      label={field.label}
                      name={field.name}
                      value={form_book[field.name as keyof typeof form_book] as string}
                      options={field.options || []}
                      onChange={handleChange} 
                    />
                  );
                }
                
                return (
                  <InputField
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    type={field.type}
                    value={form_book[field.name as keyof typeof form_book] as string | number}
                    onChange={handleChange}
                  />
                );
              })}
              <TextAreaField
                label="Descripción"
                name="description"
                value={form_book.description}
                onChange={handleChange}
                placeholder="Escribe la sinopsis o descripción del libro..."
              />
            </form>
            <div className="card-actions justify-end">
              <button
                className="btn btn-accent guardar-cambios-edicion-libro"
                aria-label="Guardar cambios"
                onClick={() => {
                  edit_book();
                }}
              >
                Guardar cambios
              </button>
              <button className="btn btn-accent cancelar-cambios-edicion-libro"
                aria-label="Cancelar cambios"
                onClick={() => {
                  fetchear_book();
                  toasts.push("Cambios descartados", { type: "success" });
                }}
              >
                Cancelar cambios
              </button>
              <button className="btn btn-accent volverAlHome-edicion-libro"
              aria-label="Volver a home"
              onClick={() => {
                navigate(`/Home`)
              }}
              >
                Volver al Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};
