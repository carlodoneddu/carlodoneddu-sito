import type { Metadata } from 'next'
import '../styles/globals.css'

const siteUrl = 'https://carlodoneddu.com'
const description = 'Sito ufficiale di Carlo Doneddu, cantautore, chitarrista e compositore sardo. Concerti, discografia, nuovo disco e progetti.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Carlo Doneddu — Cantautore, Chitarrista, Compositore',
    template: '%s | Carlo Doneddu',
  },
  description,
  keywords: ['Carlo Doneddu', 'cantautore sardo', 'chitarrista', 'compositore', 'musica sarda', 'Figli di Iubal', 'Concerto Degenerativo', 'concerti Sardegna 2026'],
  authors: [{ name: 'Carlo Doneddu' }],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: siteUrl,
    siteName: 'Carlo Doneddu',
    title: 'Carlo Doneddu — Cantautore, Chitarrista, Compositore',
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Carlo Doneddu — Cantautore, Chitarrista, Compositore',
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Carlo Doneddu',
  url: siteUrl,
  jobTitle: 'Cantautore, Chitarrista, Compositore',
  description,
  sameAs: [
    'https://www.youtube.com/@carlodoneddu',
    'https://www.facebook.com/donedduc/',
    'https://www.instagram.com/carlodoneddu/',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
