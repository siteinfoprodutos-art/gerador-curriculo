import React, { useRef } from 'react';
import { Camera, Trash2, Upload, User } from 'lucide-react';

interface ImageUploaderProps {
  photo?: string;
  onPhotoChange: (base64Photo?: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ photo, onPhotoChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Por favor, selecione uma imagem válida (PNG, JPG ou WEBP).');
      return;
    }

    // Max 10MB input, then compress
    if (file.size > 10 * 1024 * 1024) {
      alert('A imagem é muito grande. Escolha uma foto de até 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Create canvas to resize to crisp max 512x512
        const canvas = document.createElement('canvas');
        const maxSize = 512;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.88);
          onPhotoChange(compressedBase64);
        } else {
          onPhotoChange(e.target?.result as string);
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
    // Reset file input so user can re-select same file if desired
    event.target.value = '';
  };

  const handleRemovePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPhotoChange(undefined);
  };

  return (
    <div id="image-uploader-container" className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70">
      <div className="relative group">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 flex items-center justify-center shadow-inner">
          {photo ? (
            <img
              src={photo}
              alt="Foto do perfil"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
              <User className="w-10 h-10 stroke-[1.5]" />
              <span className="text-[11px] font-medium mt-1">Sem foto</span>
            </div>
          )}
        </div>

        {/* Quick camera trigger button on avatar */}
        <button
          type="button"
          id="btn-trigger-upload-photo"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Adicionar ou alterar foto"
          className="absolute bottom-0 right-0 p-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-transform hover:scale-105 active:scale-95"
        >
          <Camera className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
          <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Foto do Currículo <span className="text-xs font-normal text-slate-500 dark:text-slate-400">(Opcional)</span>
          </h4>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
          Aceita PNG, JPG ou WEBP. Se não adicionar, o currículo se ajusta automaticamente com elegância sem deixar espaços vazios.
        </p>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <button
            type="button"
            id="btn-select-photo-file"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 shadow-sm transition-colors"
          >
            <Upload className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            {photo ? 'Alterar foto' : 'Selecionar foto'}
          </button>

          {photo && (
            <button
              type="button"
              id="btn-remove-photo"
              onClick={handleRemovePhoto}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remover
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/jpg, image/webp"
          className="hidden"
          onChange={handleFileSelect}
        />
      </div>
    </div>
  );
};
