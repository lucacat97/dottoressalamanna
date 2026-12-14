// Public consultation request form: validates the submission and emails it
// to the practice. The recipient and the template are fixed here; the browser
// chooses neither.
import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3.25.76'
import { sendLoggedTemplateEmail } from '../_shared/transactional-email-templates/send-logged.ts'

const RECIPIENT = 'dott.lamanna.a@gmail.com'

const CHANNELS = {
  standard: 'Web — Richiesta consulenza',
  pec: 'PEC — Richiesta diretta alla Dott.ssa',
  direct: 'Diretto — Scrivi alla Dott.ssa',
} as const

const supabaseUrl = (Deno.env.get('SUPABASE_URL') ?? '').replace(/\/$/, '')
// Attachments are the signed links issued by sign-web-consultation-attachment.
const ATTACHMENT_PREFIX = `${supabaseUrl}/storage/v1/object/sign/consultation-attachments/web/`

const BodySchema = z.object({
  variant: z.enum(['standard', 'pec', 'direct']).default('standard'),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional().default(''),
  message: z.string().trim().min(10).max(2000),
  sourcePage: z.string().trim().max(500).optional().default(''),
  attachments: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(255),
        url: z.string().url().max(2000).refine((u) => u.startsWith(ATTACHMENT_PREFIX), 'Invalid attachment link'),
      }),
    )
    .max(5)
    .optional()
    .default([]),
})

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  let raw: unknown
  try {
    raw = await req.json()
  } catch {
    return json({ error: 'Invalid JSON in request body' }, 400)
  }
  const parsed = BodySchema.safeParse(raw)
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400)
  const data = parsed.data

  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!supabaseUrl || !serviceKey) {
    console.error('Missing required environment variables')
    return json({ error: 'Server configuration error' }, 500)
  }
  const supabase = createClient(supabaseUrl, serviceKey)

  try {
    const result = await sendLoggedTemplateEmail(supabase, 'consultation-request', RECIPIENT, {
      idempotencyKey: `consult-req-${data.variant}-${crypto.randomUUID()}`,
      templateData: {
        requesterName: data.name,
        requesterEmail: data.email,
        requesterPhone: data.phone,
        message: data.message,
        sourcePage: data.sourcePage,
        channel: CHANNELS[data.variant],
        attachments: data.attachments,
      },
    })
    if (!result.sent) return json({ success: false, reason: 'email_suppressed' })
    return json({ success: true })
  } catch (error) {
    console.error('send-consultation-request error', error instanceof Error ? error.message : String(error))
    return json({ error: 'Failed to send email' }, 500)
  }
})
