import {
  sendTemplateEmail,
  type SendTemplateEmailOptions,
  type SendTemplateEmailResult,
} from './send-email.ts'

// Minimal shape of the service-role client, so callers can pass any supabase-js version.
interface LogClient {
  from(table: string): {
    insert(row: Record<string, unknown>): PromiseLike<{ error: { code?: string; message?: string } | null }>
  }
}

/**
 * Sends a registered template and records the outcome in email_send_log
 * ('sent', 'suppressed' or 'failed'). The log row never decides the send
 * result: a failed log write is only reported on the console.
 */
export async function sendLoggedTemplateEmail(
  db: LogClient,
  templateName: string,
  to: string,
  options: SendTemplateEmailOptions = {},
): Promise<SendTemplateEmailResult> {
  const messageId = crypto.randomUUID()
  const log = async (status: 'sent' | 'suppressed' | 'failed', errorMessage?: string) => {
    const { error } = await db.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: to,
      status,
      ...(errorMessage ? { error_message: errorMessage } : {}),
    })
    if (error) {
      console.error('Failed to insert email_send_log', { code: error.code, message: error.message, status })
    }
  }

  try {
    const result = await sendTemplateEmail(templateName, to, options)
    if (result.sent) await log('sent')
    else if (result.reason === 'recipient_suppressed') await log('suppressed')
    return result
  } catch (error) {
    await log('failed', (error instanceof Error ? error.message : String(error)).slice(0, 1000))
    throw error
  }
}
