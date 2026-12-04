interface LeadEmailParams {
  name: string
  email: string
  message: string
}

const RESEND_TIMEOUT_MS = 5000

/**
 * Sends a new-lead notification email via Resend.
 * Best-effort: never throws (the contact submission is already saved), so a
 * failure here must never fail the user's request. Logs and returns the result.
 */
export async function sendLeadNotification({
  name,
  email,
  message,
}: LeadEmailParams) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_NOTIFICATION_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !to || !from) {
    console.warn('Resend email notification not configured; skipping')
    return { success: false, error: 'not_configured' }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: from,
        to: [to],
        subject: `New lead from ericfletcher.xyz — ${name}`,
        text: `New contact form submission:\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
        replyTo: email,
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Resend notification failed:', error)
      return { success: false, error }
    }

    return { success: true }
  } catch (error) {
    console.error('Error sending Resend notification:', error)
    return { success: false, error }
  } finally {
    clearTimeout(timeout)
  }
}
