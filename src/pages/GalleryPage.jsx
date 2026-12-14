import { PHOTOS } from '../data.js';

export default function GalleryPage({ onOpen }) {
  return (
    <section id="gallery">
      <h2>Галерея</h2>
      <p className="lead">Белый кузов, серебристые диски, красные суппорты. Нажмите на фото, чтобы открыть его на весь экран.</p>
      <div className="gallery">
        {PHOTOS.map((p, i) => (
          <button
            key={p.src}
            type="button"
            className={'ph' + (p.wide ? ' wide' : '')}
            aria-label={'Открыть фото: ' + p.alt}
            onClick={() => onOpen(i)}
          >
            <img src={p.src} alt={p.alt} loading="lazy" />
            <span className="cap"><b>{p.alt}</b>{p.note}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
