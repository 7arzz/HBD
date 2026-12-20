import { CONFIG } from '../config.js';

export default function ClosingSection({ onRestart }) {
  return (
    <section id="closing" className="section">
      <div className="closing-card">
        <div className="closing-quote-mark" aria-hidden="true">
          &ldquo;
        </div>
        <p>
          Semoga hidup selalu
          <br />
          lembut ke kamu.
          <br />
          <br />
          Tetap jadi versi terbaik
          <br />
          dari dirimu sendiri.
          <br />
          <br />
          Dan jangan lupa...
          <br />
          kamu itu berharga.
        </p>
        <div className="closing-divider" aria-hidden="true" />
        <span className="author">— {CONFIG.author}</span>
      </div>

      <div className="closing-action">
        <button type="button" className="btn-secondary" onClick={onRestart}>
          Kembali ke Awal
        </button>
      </div>
    </section>
  );
}
