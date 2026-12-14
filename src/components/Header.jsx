import { TABS } from '../data.js';

export default function Header({ path }) {
  return (
    <header className="top">
      <a className="brand" href="#/">Гараж<span>.</span></a>
      <nav aria-label="Разделы">
        {TABS.map((t) => (
          <a
            key={t.path}
            href={'#' + t.path}
            className={t.path === path ? 'on' : undefined}
            aria-current={t.path === path ? 'page' : undefined}
          >
            {t.title}
          </a>
        ))}
      </nav>
    </header>
  );
}
