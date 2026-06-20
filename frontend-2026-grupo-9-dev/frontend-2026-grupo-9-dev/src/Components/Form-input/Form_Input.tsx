/* eslint-disable react-refresh/only-export-components */
import React from "react";
import {BOOK_TYPES, BOOK_GENRES, BOOK_LANGUAGES, BOOK_STATES} from "@Domain/Book";

interface InputFieldProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

export const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
}: InputFieldProps) => (
  <div className="form-control w-full">
    <label className="label">
      <span className="label-text font-bold">{label}</span>
    </label>
    <input
      name={name}
      type={type}
      className="input input-bordered w-full bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
      value={value ?? ""}
      onChange={onChange}
    />
  </div>
);

interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  options: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const SelectField = ({ label, name, value, options, onChange }: SelectFieldProps) => (
  <div className="form-control w-full">
    <label className="label">
      <span className="label-text font-bold">{label}</span>
    </label>
    <select
      name={name}
      className="select select-bordered w-full bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
      value={value || ""}
      onChange={onChange}
    >
      <option value="" disabled>Seleccione una opción</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

export const formFields = [
  { label: "Título del libro", name: "title" },
  { label: "Tipo", name: "type", type: "select", options: [...BOOK_TYPES] },
  { label: "Género", name: "genre", type: "select", options: [...BOOK_GENRES] },
  { label: "Idioma", name: "language", type: "select", options: [...BOOK_LANGUAGES] },
  { label: "Editorial", name: "editorial" },
  { label: "Cantidad de páginas", name: "totalPages", type: "number" },
  { label: "Autor", name: "author" },
  { label: "Estado", name: "state", type: "select", options: [...BOOK_STATES]},
  { label: "Fecha de publicación", name: "publicationDate", type: "date" },
  { label: "ISBN", name: "isbn" },
];

interface TextAreaFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  maxLength?: number;
}

export const TextAreaField = ({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  maxLength = 500,
}: TextAreaFieldProps) => (
  <div className="form-control w-full md:col-span-2 mt-2">
    <label className="label">
      <span className="label-text font-bold">{label}</span>
    </label>
    <textarea
      name={name}
      className="textarea textarea-bordered h-32 w-full bg-slate-50 text-base leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      maxLength={maxLength}
    ></textarea>

    <label className="label justify-end mt-1">
      <span className="label-text-alt text-slate-400">
        {value.length}/{maxLength} caracteres
      </span>
    </label>
  </div>
);
