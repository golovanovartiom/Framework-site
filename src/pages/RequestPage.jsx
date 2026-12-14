import { useState } from 'react';
import { FORM_ENDPOINT } from '../data.js';

export default function RequestPage({ onSent }) {
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!FORM_ENDPOINT) return onSent('Заявки скоро заработают');
    const form = e.currentTarget;
    setBusy(true);
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      onSent('Заявка отправлена. Мы свяжемся с вами');
    } catch {
      onSent('Заявка не ушла. Проверьте интернет и попробуйте ещё раз');
    }
    setBusy(false);
  };

  return (
    <section id="request" className="request">
      <h2>Заявка</h2>
      <p className="lead">Оставьте имя и телефон. Мы свяжемся с вами и расскажем, как привезти этот Porsche в Молдову.</p>
      <div className="cols">
        <form onSubmit={submit}>
          <label className="field"><span>Имя</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label className="field"><span>Телефон</span>
            <input name="phone" type="tel" autoComplete="tel" required />
          </label>
          <label className="field"><span>Комментарий</span>
            <textarea name="message" rows="4" />
          </label>
          <button className="cta" type="submit" disabled={busy}>
            {busy ? 'Отправляем…' : 'Отправить заявку'}
          </button>
        </form>
        <div className="pic">
          <img src="images/front.jpg" alt="Porsche 911 Carrera S, вид спереди" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
