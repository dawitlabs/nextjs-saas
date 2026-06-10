import { Resend } from 'resend'

if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set')

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail({
	to,
	subject,
	html
}: {
	to: string
	subject: string
	html: string
}) {
	const from = process.env.EMAIL_FROM ?? 'noreply@example.com'
	const { error } = await resend.emails.send({ from, to, subject, html })
	if (error) throw new Error(`Email send failed: ${error.message}`)
}
