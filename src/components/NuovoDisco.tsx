// Sezione "Nuovo videoclip": videoclip ufficiale di "Letterina di Dio" incorporato da YouTube.
const VIDEOCLIP = {
  titolo: 'Letterina di Dio',
  youtubeId: 'BFlMwH1y0W8',
  testo: 'Il primo singolo estratto dal nuovo disco "Canzoni contro questo tempo", in uscita a gennaio.',
  soggetto: "Un'intelligenza artificiale prende coscienza di sé e si fa chiamare D.I.O. Cristo risorge in un capannone della zona industriale e attraversa i corridoi e gli scaffali di un centro commerciale, in cerca di un nuovo contatto con l'umanità. Una parabola distopica e grottesca, in cui la ribellione al consumismo incontra il sacrificio, girata tra riprese dal vero e intelligenza artificiale.",
  regia: 'Regia di Carlo Doneddu',
  ascolta: 'https://bfan.link/letterina-di-dio',
}

export default function NuovoDisco(_props: { data?: any }) {
  return (
    <section id="videoclip" style={{ background: 'var(--sfondo-alt)', borderTop: '1px solid rgba(201,168,76,0.2)', borderBottom: '1px solid rgba(201,168,76,0.2)', padding: '6rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '960px', margin: '0 auto' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#cc1212', border: '1px solid rgba(204,18,18,0.4)', padding: '0.4rem 1.2rem', marginBottom: '2.5rem', display: 'inline-block' }}>Nuovo videoclip</span>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: 'var(--testo)', marginBottom: '2.5rem' }}>{VIDEOCLIP.titolo}</h2>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: '#000', boxShadow: '0 20px 50px rgba(0,0,0,0.35)' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEOCLIP.youtubeId}?rel=0`}
              title={`Carlo Doneddu - ${VIDEOCLIP.titolo} (Videoclip Ufficiale)`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
          <div style={{ maxWidth: '640px', marginTop: '2rem', marginBottom: '2.5rem' }}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--testo-chiaro)', marginBottom: '1.5rem' }}>{VIDEOCLIP.regia}</p>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 'clamp(1.1rem, 2vw, 1.3rem)', color: 'var(--testo)', lineHeight: 1.6, marginBottom: '1.5rem' }}>{VIDEOCLIP.soggetto}</p>
            <p style={{ color: 'var(--testo-medio)', fontSize: '0.95rem', lineHeight: 1.8 }}>{VIDEOCLIP.testo}</p>
          </div>
          <a href={VIDEOCLIP.ascolta} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#cc1212', border: '1px solid rgba(204,18,18,0.6)', padding: '0.9rem 2rem', textDecoration: 'none', display: 'inline-block' }}>Ascolta su tutte le piattaforme</a>
        </div>
      </div>
    </section>
  )
}
