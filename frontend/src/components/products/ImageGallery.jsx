import { useState } from 'react';
import { assetUrl } from '../../utils/format';
export default function ImageGallery({ images = [] }) {
  const normalized = images.map((image) => typeof image === 'string' ? image : image.url || image.imageUrl).filter(Boolean);
  const [active, setActive] = useState(0);
  if (!normalized.length) return <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-slate-100 text-sm font-bold text-slate-400">No images available</div>;
  return (
    <div>
      <div className="overflow-hidden rounded-2xl bg-slate-100"><img src={assetUrl(normalized[active])} alt={`Product view ${active + 1}`} className="aspect-[4/3] w-full object-cover" /></div>
      {normalized.length > 1 && <div className="mt-3 grid grid-cols-5 gap-2">{normalized.map((image, index) => <button key={index} onClick={() => setActive(index)} className={`overflow-hidden rounded-xl border-2 ${active === index ? 'border-primary' : 'border-transparent'}`}><img src={assetUrl(image)} alt="" className="aspect-square w-full object-cover" /></button>)}</div>}
    </div>
  );
}
