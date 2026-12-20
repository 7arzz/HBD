import { CONFIG } from '../config.js';

export default function OpeningSection({ onNext }) {
  return (
    <section id="opening" className="section">
      {/* Editorial hairline date mark (replaces badge) */}
      <div className="date-eyebrow">
        <span className="eyebrow-rule" aria-hidden="true" />
        <span>
          {CONFIG.date}
          <span className="eyebrow-ornament" aria-hidden="true">
            ✦
          </span>
          Special Day
        </span>
        <span className="eyebrow-rule right" aria-hidden="true" />
      </div>

      <h1 className="opening-title">
        Happy Birthday
        <br />
        {CONFIG.nickname}
      </h1>

      <p className="opening-subtitle">
        Udah nambah umur aja nihh...
        <br />
        Semoga semua doa-doamu terkabul ya
      </p>

      <div className="opening-divider" aria-hidden="true" />

      <div className="opening-action">
        <button type="button" className="btn-primary" onClick={onNext}>
          Buka Sesuatu
        </button>
      </div>
    </section>
  );
}
