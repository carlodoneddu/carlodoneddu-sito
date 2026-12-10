// Foto principale: copertina del disco "Canzoni contro questo tempo".
// L'immagine è in /public, quindi non dipende più dal campo heroImmagine di Sanity
// (che resta usato solo per l'anteprima social, in page.tsx).
const DISCO = {
  titolo: 'Canzoni contro questo tempo',
  uscita: 'In uscita a gennaio',
  copertina: '/copertina-canzoni-contro-questo-tempo.jpg',
}

export default function Hero(_props: { heroImage?: string }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@300;400&display=swap');
        .hero-wrap { width: 100%; }
        .hero-foto {
          width: 100%;
          position: relative;
          overflow: hidden;
          aspect-ratio: 2;
          background: #b9a98a;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center 70%;
          background-repeat: no-repeat;
        }
        .hero-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 85%, rgba(0,0,0,0.8) 100%);
        }
        .hero-disco {
          position: absolute;
          top: 11%;
          left: 0;
          width: 100%;
          padding: 0 1.5rem;
          box-sizing: border-box;
          text-align: center;
          z-index: 2;
        }
        .hero-disco-titolo {
          font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
          font-weight: 300;
          font-size: clamp(1.1rem, 2.9vw, 2.6rem);
          letter-spacing: 0.3em;
          text-transform: uppercase;
          line-height: 1.3;
          color: #f4ede4;
          text-shadow: 0 1px 12px rgba(60,40,20,0.35);
          margin: 0 0 0 0.3em;
        }
        .hero-disco-uscita {
          margin: clamp(0.7rem, 1.6vw, 1.4rem) 0 0 0.45em;
          font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
          font-size: clamp(0.6rem, 1vw, 0.85rem);
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: #f4ede4;
          font-weight: 400;
        }
        .hero-nome {
          position: absolute;
          bottom: 12%;
          left: 0;
          width: 100%;
          text-align: center;
          font-family: 'Bebas Neue', 'Arial Black', sans-serif;
          font-size: clamp(3rem, 10vw, 8rem);
          font-weight: 400;
          line-height: 1;
          color: #8b1a1a;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          text-shadow: 2px 2px 0px rgba(0,0,0,0.7), 3px 3px 10px rgba(0,0,0,0.5);
          z-index: 2;
        }
        .hero-band {
          width: 100%;
          background: var(--sfondo);
          padding: 1.5rem 2rem;
          text-align: center;
          border-bottom: 1px solid rgba(0,0,0,0.08);
        }
        .hero-ruoli {
          font-size: clamp(0.6rem, 1.2vw, 0.82rem);
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--testo-medio);
          font-weight: 300;
        }
        @media (max-width: 768px) {
          .hero-foto { aspect-ratio: 0.9; }
          .hero-bg { background-position: center 55%; }
          .hero-disco { top: 9%; }
          .hero-disco-titolo { font-size: clamp(0.95rem, 4.6vw, 1.4rem); letter-spacing: 0.22em; }
          .hero-disco-uscita { font-size: 0.62rem; letter-spacing: 0.3em; }
          .hero-nome { bottom: 8%; }
          .hero-band { padding: 1.2rem 1rem; }
        }
      `}</style>
      <div className="hero-wrap">
        <div className="hero-foto">
          <div
            className="hero-bg"
            role="img"
            aria-label={`Copertina del disco ${DISCO.titolo}`}
            style={{ backgroundImage: `url(${DISCO.copertina})` }}
          />
          <div className="hero-gradient" />
          <div className="hero-disco">
            <p className="hero-disco-titolo">{DISCO.titolo}</p>
            <p className="hero-disco-uscita">{DISCO.uscita}</p>
          </div>
          <h1 className="hero-nome">Carlo Doneddu</h1>
        </div>
        <div className="hero-band">
          <p className="hero-ruoli">Cantautore · Chitarrista · Compositore</p>
        </div>
      </div>
    </>
  )
}
