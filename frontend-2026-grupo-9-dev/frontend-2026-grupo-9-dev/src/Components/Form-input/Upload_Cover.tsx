import React, { useRef, useState, useEffect } from 'react';

interface CoverUploadProps {
  initialImage?: string;
  onImageChange: (image: File | string | null) => void; 
}

export const CoverUpload = ({ initialImage, onImageChange }: CoverUploadProps) => {
  const [preview, setPreview] = useState<string | null>(initialImage || null);
  const [urlInput, setUrlInput] = useState<string>(''); 
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialImage) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreview(initialImage);
    }
  }, [initialImage]);

  // pc
  const handleDivClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      setUrlInput(''); 
      onImageChange(file);
    }
  };

  // url
  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setUrlInput(url);
    
    if (url.startsWith('http') || url.startsWith('data:')) {
      setPreview(url);
      onImageChange(url);
    } else if (url === '') {
      setPreview(null);
      onImageChange(null);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setUrlInput('');
    onImageChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-xs mx-auto p-4">
      {}
      <div 
        onClick={handleDivClick}
        className="relative flex flex-col items-center justify-center w-full aspect-[2/3] max-h-[520px] border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer overflow-hidden group"
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg" 
          className="hidden" 
        />

        {preview ? (
          <>
            <img src={preview} alt="Portada" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white font-bold">Cambiar Portada</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center text-center p-6">
            <div className="bg-white p-3 rounded-full shadow-sm mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="font-bold text-slate-700">Subir Portada</p>
            <p className="text-xs text-slate-400 mt-1">PNG, JPG hasta 5MB</p>
          </div>
        )}
      </div>

      {}
      <div className="w-full mt-2">
        <div className="divider text-xs text-slate-400 mt-0 mb-3">O pega una URL</div>
        <input 
          type="text" 
          placeholder="https://ejemplo.com/imagen.jpg" 
          className="input input-bordered input-sm w-full bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
          value={urlInput}
          onChange={handleUrlChange}
        />
      </div>

      {preview && (
        <button 
          onClick={handleRemove}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-500 transition-colors"
        >
          Eliminar portada
        </button>
      )}
    </div>
  );
};