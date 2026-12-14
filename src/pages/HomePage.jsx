import Counter from '../components/Counter.jsx';
import { NB, SPECS } from '../data.js';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Porsche 911<br />Carrera S</h1>
        <p className="lead">Двигатель сзади, привод на задние колёса и характер, который узнают с первого поворота. Спорткар на каждый день.</p>
        <img className="hero-img" src="images/front3q.jpg" width="1500" height="844" alt="Белый Porsche 911 Carrera S, вид спереди" />
      </section>

      <section className="buy">
        <div>
          <p className="price">{`от ≈ 3${NB}150${NB}000 лей`}</p>
          <p className="note">{`Цена в Германии 156${NB}500${NB}€ с НДС, по курсу около 20,1 лея за 1${NB}€. В Молдове итоговая стоимость зависит от растаможки, акциза, НДС и доставки.`}</p>
        </div>
        <a className="cta" href="#/request">Оставить заявку</a>
      </section>

      <section id="specs" className="specs" aria-label="Главное в цифрах">
        {SPECS.map((s) => (
          <div className="spec" key={s.label}>
            <b><Counter value={s.value} decimals={s.decimals} /><small>{s.unit}</small></b>
            <p>{s.label}</p>
          </div>
        ))}
      </section>
    </>
  );
}
