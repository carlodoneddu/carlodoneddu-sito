import { NextRequest, NextResponse } from 'next/server'

const BREVO_API_URL = 'https://api.brevo.com/v3'
const LIST_NAME = 'Newsletter Carlo Doneddu'

let cachedListId: number | null = null

async function getListId(apiKey: string): Promise<number> {
  if (cachedListId) return cachedListId
  const res = await fetch(`${BREVO_API_URL}/contacts/lists?limit=50&offset=0`, {
    headers: { 'api-key': apiKey, accept: 'application/json' },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error('Impossibile recuperare le liste Brevo')
  const data = await res.json()
  const list = (data.lists || []).find((l: any) => l.name === LIST_NAME)
  if (!list) throw new Error(`Lista "${LIST_NAME}" non trovata su Brevo`)
  cachedListId = list.id
  return list.id
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'Configurazione mancante lato server' }, { status: 500 })
  }

  let email: string | undefined
  try {
    const body = await req.json()
    email = body.email
  } catch {
    return NextResponse.json({ error: 'Richiesta non valida' }, { status: 400 })
  }

  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Email non valida' }, { status: 400 })
  }

  try {
    const listId = await getListId(apiKey)
    const res = await fetch(`${BREVO_API_URL}/contacts`, {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        email,
        listIds: [listId],
        updateEnabled: true,
      }),
    })

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}) as any)
      if (errData.code !== 'duplicate_parameter') {
        throw new Error(errData.message || 'Errore durante l\'iscrizione')
      }
    }

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Errore interno' }, { status: 500 })
  }
}
