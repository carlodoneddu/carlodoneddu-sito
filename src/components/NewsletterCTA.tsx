'use client'

import { useState } from 'react'

export default function NewsletterCTA() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Errore')
      setStatus('success')
      setMessage('Iscrizione confermata. Grazie!')
      setEmail('')
    } catch (err: any) {
      setStatus('error')
      setMessage(err.message || 'Qualcosa è andato storto. Riprova.')
    }
  }

  return (
    <section id="newsletter" style={{ background: 'var(--sfondo-alt)' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="sezione-titolo" style={{ marginInline: 'auto' }}>Resta aggiornato</h2>
        <div className="sezione-linea" style={{ marginInline: 'auto' }} />
        <p style={{ color: 'var(--testo-medio)', maxWidth: 480, margin: '0 auto 2.5rem', fontSize: '1.05rem' }}>
          Iscriviti alla newsletter per novità su concerti, nuovo disco e progetti.
        </p>
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}
        >
          <input
            type="email"
            required
            placeholder="La tua email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: '0.9rem 1.2rem',
              border: '1px solid rgba(0,0,0,0.15)',
              background: 'var(--sfondo)',
              color: 'var(--testo)',
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              minWidth: 260,
            }}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            style={{
              padding: '0.9rem 2rem',
              background: 'var(--rosso)',
              color: '#fff',
              border: 'none',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '1rem',
              letterSpacing: '0.05em',
              cursor: status === 'loading' ? 'default' : 'pointer',
              opacity: status === 'loading' ? 0.7 : 1,
            }}
          >
            {status === 'loading' ? 'Invio...' : 'Iscriviti'}
          </button>
        </form>
        {message && (
          <p style={{ color: status === 'error' ? 'var(--rosso)' : 'var(--testo-medio)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            {message}
          </p>
        )}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <a href="https://www.youtube.com/@carlodoneddu" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--testo)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/></svg>
          </a>
          <a href="https://www.facebook.com/donedduc/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--testo)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1C0 18.1 4.4 23 10.1 24v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.2h3.4l-.5 3.5h-2.8V24C19.6 23 24 18.1 24 12.1z"/></svg>
          </a>
          <a href="https://www.instagram.com/carlodoneddu/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--testo)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8 0 3.2 0 3.6-.1 4.8-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.3 2.2 12c0-3.2 0-3.6.1-4.8C2.4 3.9 4 2.3 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1.1 8.3 0 8.7 0 12c0 3.3 0 3.7.1 4.9.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24c3.3 0 3.7 0 4.9-.1 4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9 0-3.3 0-3.7-.1-4.9C23.7 2.7 21.3.3 16.9.1 15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/></svg>
          </a>
        </div>
      </div>
    </section>
  )
}
