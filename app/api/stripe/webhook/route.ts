import { handleWebhookEvent } from '@/lib/server/stripe/webhooks'
import { stripe } from '@/lib/server/stripe'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
	const body = await request.text()
	const sig = request.headers.get('stripe-signature')

	if (!sig) return NextResponse.json({ error: 'No signature' }, { status: 400 })
	if (!process.env.STRIPE_WEBHOOK_SECRET)
		return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 })

	let event
	try {
		event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET)
	} catch {
		return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
	}

	try {
		await handleWebhookEvent(event)
	} catch (err) {
		console.error('Webhook handler error:', err)
		return NextResponse.json({ error: 'Handler failed' }, { status: 500 })
	}

	return NextResponse.json({ received: true })
}
