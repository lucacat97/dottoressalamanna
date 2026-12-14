import { createClient } from 'npm:@supabase/supabase-js@2'
import { createEmailWebhookHandler } from 'npm:@lovable.dev/email-js@0.17.0'

type Reason = 'bounce' | 'complaint' | 'unsubscribe'

const SEND_LOG: Record<Reason, { status: 'bounced' | 'complained' | 'suppressed'; message: string }> = {
  bounce: { status: 'bounced', message: 'Permanent bounce — email address is invalid or rejected' },
  complaint: { status: 'complained', message: 'Spam complaint — recipient marked email as spam' },
  unsubscribe: { status: 'suppressed', message: 'Recipient unsubscribed' },
}

// Keeps the app's own record of bounces, complaints and unsubscribes.
// These rows are a convenience view only: Lovable blocks suppressed
// recipients at send time, whatever is stored here.
async function recordSuppression(
  event: { event_id: string; data: { recipient: string; message_id?: string | null } },
  reason: Reason,
) {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )
  const email = event.data.recipient.toLowerCase()
  const messageId = event.data.message_id ?? null

  const { error: suppressError } = await supabase
    .from('suppressed_emails')
    .upsert({ email, reason, metadata: null }, { onConflict: 'email' })
  if (suppressError) {
    console.error('Failed to upsert suppressed email', {
      event_id: event.event_id,
      code: suppressError.code,
      message: suppressError.message,
    })
    throw new Error('Failed to write suppression')
  }

  const { status, message } = SEND_LOG[reason]

  // Redeliveries of the same event must not add a second log row.
  if (messageId) {
    const { data: existing, error: lookupError } = await supabase
      .from('email_send_log')
      .select('id')
      .eq('message_id', messageId)
      .eq('template_name', 'system')
      .eq('status', status)
      .limit(1)
    if (lookupError) {
      console.error('Failed to read email_send_log', {
        event_id: event.event_id,
        code: lookupError.code,
        message: lookupError.message,
      })
      throw new Error('Failed to read send log')
    }
    if (existing && existing.length > 0) return
  }

  const { error: insertError } = await supabase.from('email_send_log').insert({
    message_id: messageId,
    template_name: 'system',
    recipient_email: email,
    status,
    error_message: message,
    metadata: null,
  })
  if (insertError) {
    console.error('Failed to insert email_send_log', {
      event_id: event.event_id,
      code: insertError.code,
      message: insertError.message,
    })
    throw new Error('Failed to write send log')
  }
}

const handler = createEmailWebhookHandler({
  apiKey: Deno.env.get('LOVABLE_API_KEY')!,
  on: {
    'email.bounced': (event) => recordSuppression(event, 'bounce'),
    'email.complaint': (event) => recordSuppression(event, 'complaint'),
    'email.unsubscribed': (event) => recordSuppression(event, 'unsubscribe'),
  },
})

Deno.serve((req) => handler(req))
