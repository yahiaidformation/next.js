import type { NextApiRequest, NextApiResponse } from 'next'

type Data = { ok: boolean; message?: string }

export default function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, message: 'Method not allowed' })
  }

  const { name, email, message } = req.body || {}
  if (!email || !message) {
    return res.status(400).json({ ok: false, message: 'Missing required fields' })
  }

  // In a production app you would queue the message, send email, or persist it.
  // Here we acknowledge receipt so the frontend can show a success state.
  return res.status(200).json({ ok: true, message: 'Message received' })
}
