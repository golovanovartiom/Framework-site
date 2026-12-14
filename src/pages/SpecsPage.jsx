import Counter from '../components/Counter.jsx';
import { NB, GROUPS, FACTS } from '../data.js';

// Фото сбоку с линиями размеров (положение линий задано в процентах от ширины фото)
function Dims() {
  return (
    <figure className="dims">
      <img src="images/side.jpg" width="1500" height="844" alt="Porsche 911 Carrera S, вид сбоку с размерами" loading="lazy" />
      <div className="dim" style={{ left: '9%', width: '82%', bottom: 68 }}>
        <span>{`Длина 4${NB}542${NB}мм`}</span>
      </div>
      <div className="dim" style={{ left: '26%', width: '46.5%', bottom: 28 }}>
        <span>{`Колёсная база 2${NB}450${NB}мм`}</span>
      </div>
    </figure>
  );
}

export default function SpecsPage() {
  return (
    <section id="details">
      <h2>Характеристики</h2>
      <p className="lead">Мотор, размеры и динамика: коротко и по делу.</p>
      <Dims />

      {GROUPS.map((g) => (
        <div className="group" key={g.title}>
          <h3>{g.title}</h3>
          <dl className="rows">
            {g.rows.map(([name, value]) => (
              <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      ))}

      <div className="facts" role="group" aria-label="Если посчитать">
        {FACTS.map((f) => (
          <div className="spec" key={f.label}>
            <b><Counter value={f.value} decimals={f.decimals} /><small>{f.unit}</small></b>
            <p>{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
