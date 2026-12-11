// Sezione "Nuovo videoclip": videoclip ufficiale di "Letterina di Dio" incorporato da YouTube.
const VIDEOCLIP = {
  titolo: 'Letterina di Dio',
  youtubeId: 'BFlMwH1y0W8',
  testo: 'Il primo singolo estratto dal nuovo disco "Canzoni contro questo tempo", in uscita a gennaio.',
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
          <p style={{ color: 'var(--testo-medio)', fontSize: '1rem', lineHeight: 1.8, maxWidth: '620px', marginTop: '2.5rem', marginBottom: '2rem' }}>{VIDEOCLIP.testo}</p>
          <a href={VIDEOCLIP.ascolta} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#cc1212', border: '1px solid rgba(204,18,18,0.6)', padding: '0.9rem 2rem', textDecoration: 'none', display: 'inline-block' }}>Ascolta su tutte le piattaforme</a>
        </div>
      </div>
    </section>
  )
}
