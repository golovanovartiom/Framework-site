const h = React.createElement;
const { useState, useEffect, useRef } = React;

/* ---------- Число, которое плавно «набегает» ---------- */
function Counter({ value, decimals }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);

  return h('span', { ref }, n.toFixed(decimals).replace('.', ','));
}

/* ---------- Блоки страницы ---------- */
function Header() {
  return h('header', { className: 'top' },
    h('a', { className: 'brand', href: '#top' }, 'Гараж', h('span', null, '.')),
    h('nav', { 'aria-label': 'Разделы' },
      h('a', { href: '#specs' }, 'Цифры'),
      h('a', { href: '#details' }, 'Характеристики'),
      h('a', { href: '#gallery' }, 'Галерея')));
}

function Hero() {
  return h('section', { className: 'hero' },
    h('h1', null, 'Porsche 911', h('br'), 'Carrera S'),
    h('p', { className: 'lead' }, 'Двигатель сзади, привод на задние колёса и характер, который узнают с первого поворота. Спорткар на каждый день.'),
    h('img', { className: 'hero-img', src: 'images/front3q.jpg', width: 1500, height: 844, alt: 'Белый Porsche 911 Carrera S, вид спереди' }));
}

function Buy({ onRequest }) {
  return h('section', { className: 'buy' },
    h('div', null,
      h('p', { className: 'price' }, `от ≈ 3${NB}150${NB}000 лей`),
      h('p', { className: 'note' }, `Цена в Германии 156${NB}500${NB}€ с НДС, по курсу около 20,1 лея за 1${NB}€. В Молдове итоговая стоимость зависит от растаможки, акциза, НДС и доставки.`)),
    h('button', { className: 'cta', type: 'button', onClick: onRequest }, 'Оставить заявку'));
}

function Specs() {
  return h('section', { id: 'specs', className: 'specs', 'aria-label': 'Главное в цифрах' },
    SPECS.map((s) =>
      h('div', { className: 'spec', key: s.label },
        h('b', null, h(Counter, { value: s.value, decimals: s.decimals }), h('small', null, s.unit)),
        h('p', null, s.label))));
}

function Details() {
  return h('section', { id: 'details' },
    h('h2', null, 'Характеристики'),
    h('dl', { className: 'table' },
      ROWS.map(([name, value]) => h('div', { key: name }, h('dt', null, name), h('dd', null, value)))));
}

function Gallery({ onOpen }) {
  return h('section', { id: 'gallery' },
    h('h2', null, 'Галерея'),
    h('div', { className: 'gallery' },
      PHOTOS.map((p, i) =>
        h('button', {
          key: p.src,
          type: 'button',
          className: 'ph' + (p.wide ? ' wide' : ''),
          'aria-label': 'Открыть фото: ' + p.alt,
          onClick: () => onOpen(i),
        }, h('img', { src: p.src, alt: p.alt, loading: 'lazy' })))));
}

/* ---------- Просмотр фото ---------- */
function Lightbox({ index, setIndex }) {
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

  return h('dialog', {
      ref, className: 'lightbox', 'aria-label': 'Просмотр фото',
      onClose: () => setIndex(null),
      onClick: (e) => { if (e.target === ref.current) setIndex(null); },
      onTouchStart: (e) => { startX.current = e.touches[0].clientX; },
      onTouchEnd: (e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      },
    },
    h('img', { src: PHOTOS[i].src, alt: PHOTOS[i].alt }),
    h('button', { className: 'lb-btn close', type: 'button', 'aria-label': 'Закрыть', onClick: () => setIndex(null) }, '×'),
    h('button', { className: 'lb-btn prev', type: 'button', 'aria-label': 'Назад', onClick: () => go(-1) }, '‹'),
    h('button', { className: 'lb-btn next', type: 'button', 'aria-label': 'Вперёд', onClick: () => go(1) }, '›'),
    h('p', { className: 'caption' }, `${PHOTOS[i].alt} — ${i + 1} из ${PHOTOS.length}`));
}

/* ---------- Приложение ---------- */
function App() {
  const [photo, setPhoto] = useState(null);
  const [toast, setToast] = useState('');
  const timer = useRef();

  const showToast = (text) => {
    setToast(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2200);
  };

  return h(React.Fragment, null,
    h(Header),
    h('main', { id: 'top' },
      h(Hero),
      h(Buy, { onRequest: () => showToast('Заявки скоро заработают') }),
      h(Specs),
      h(Details),
      h(Gallery, { onOpen: setPhoto })),
    h('footer', null, '© 2026 Гараж. Характеристики: Porsche, цена и курс ориентировочные.'),
    h(Lightbox, { index: photo, setIndex: setPhoto }),
    toast && h('div', { className: 'toast', role: 'status' }, toast));
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
