import { useRef, useState } from 'react';
import { ImagePlus, Trash2, UploadCloud } from 'lucide-react';
import { assetUrl } from '../../utils/format';

export default function ImageUploader({ files = [], existing = [], onChange, onRemoveExisting, error }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const addFiles = (incoming) => {
    const valid = [...incoming].filter((file) => file.type.startsWith('image/') && file.size <= 30 * 1024 * 1024);
    onChange([...files, ...valid].slice(0, 8));
  };

  return (
    <div>
      <button type="button" onClick={() => inputRef.current?.click()}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => { event.preventDefault(); setDragging(false); addFiles(event.dataTransfer.files); }}
        className={`w-full rounded-2xl border-2 border-dashed px-5 py-8 text-center transition ${dragging ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-primary/50'}`}>
        <UploadCloud className="mx-auto text-primary" size={30} />
        <p className="mt-3 text-sm font-extrabold text-ink">Drop product photos here</p>
        <p className="mt-1 text-xs text-slate-500">or click to browse · JPG, PNG, WEBP · up to 30 MB each</p>
      </button>
      <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(event) => addFiles(event.target.files)} />
      {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
      {(existing.length > 0 || files.length > 0) && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {existing.map((image, index) => (
            <div key={index} className="relative overflow-hidden rounded-xl border border-slate-200">
              <img src={assetUrl(typeof image === 'string' ? image : image.url || image.imageUrl)} alt={`Existing ${index + 1}`} className="aspect-square w-full object-cover" />
              {onRemoveExisting && <button type="button" onClick={() => onRemoveExisting(index)} className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white text-red-600 shadow"><Trash2 size={13} /></button>}
            </div>
          ))}
          {files.map((file, index) => (
            <div key={`${file.name}-${index}`} className="relative overflow-hidden rounded-xl border border-slate-200">
              <img src={URL.createObjectURL(file)} alt={`Preview ${index + 1}`} className="aspect-square w-full object-cover" />
              <button type="button" onClick={() => onChange(files.filter((_, i) => i !== index))} className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white text-red-600 shadow"><Trash2 size={13} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
