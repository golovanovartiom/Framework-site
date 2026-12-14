import { useEffect, useRef } from 'react';
import { PHOTOS } from '../data.js';

// Просмотр фото на весь экран: стрелки, свайп, Esc
export default function Lightbox({ index, setIndex }) {
  const ref = useRef(null);
  const startX = useRef(0);
  const last = useRef(0);
  const open = index !== null;
  if (open) last.current = index;
  const i = last.current;
  const go = (d) => setIndex((i + d + PHOTOS.length) % PHOTOS.length);

  useEffect(() => {
    const dlg = ref.current;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Просмотр фото"
      onClose={() => setIndex(null)}
      onClick={(e) => { if (e.target === ref.current) setIndex(null); }}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <img src={PHOTOS[i].src} alt={PHOTOS[i].alt} />
      <button className="lb-btn close" type="button" aria-label="Закрыть" onClick={() => setIndex(null)}>×</button>
      <button className="lb-btn prev" type="button" aria-label="Назад" onClick={() => go(-1)}>‹</button>
      <button className="lb-btn next" type="button" aria-label="Вперёд" onClick={() => go(1)}>›</button>
      <p className="caption">
        {`${PHOTOS[i].alt} — ${i + 1} из ${PHOTOS.length}`}
        <br />
        {PHOTOS[i].note}
      </p>
    </dialog>
  );
}
