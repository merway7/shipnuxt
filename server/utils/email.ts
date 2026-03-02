import { Resend } from 'resend'

let _resend: Resend

function useResend() {
  if (_resend) return _resend

  const config = useRuntimeConfig()
  _resend = new Resend(config.resend.apiKey)

  return _resend
}

interface SendEmailOptions {
  to: string | string[]
  subject: string
  html: string
  text?: string
}

export async function sendEmail({ to, subject, html, text }: SendEmailOptions) {
  const config = useRuntimeConfig()
  const resend = useResend()

  const { data, error } = await resend.emails.send({
    from: config.resend.emailFrom,
    to: Array.isArray(to) ? to : [to],
    subject,
    html,
    text,
  })

  if (error) {
    console.error('Failed to send email:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to send email',
    })
  }

  return data
}
