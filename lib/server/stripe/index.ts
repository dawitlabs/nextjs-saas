import { eq } from 'drizzle-orm'
import Stripe from 'stripe'
import { db } from '../db'
import { subscription } from '../db/schema'

if (!process.env.STRIPE_SECRET_KEY) throw new Error('STRIPE_SECRET_KEY is not set')

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
	apiVersion: '2026-05-27.dahlia'
})

export async function getOrCreateCustomer(userId: string, email: string): Promise<string> {
	const existing = await db.query.subscription.findFirst({
		where: eq(subscription.userId, userId)
	})
	if (existing?.stripeCustomerId) return existing.stripeCustomerId

	const customer = await stripe.customers.create({ email, metadata: { userId } })

	await db
		.insert(subscription)
		.values({
			id: crypto.randomUUID(),
			userId,
			stripeCustomerId: customer.id,
			createdAt: new Date(),
			updatedAt: new Date()
		})
		.onConflictDoUpdate({
			target: subscription.userId,
			set: { stripeCustomerId: customer.id, updatedAt: new Date() }
		})

	return customer.id
}

export async function createCheckoutSession(
	userId: string,
	email: string,
	priceId: string,
	returnUrl: string
): Promise<string> {
	const customerId = await getOrCreateCustomer(userId, email)

	const checkoutSession = await stripe.checkout.sessions.create({
		customer: customerId,
		mode: 'subscription',
		line_items: [{ price: priceId, quantity: 1 }],
		success_url: `${returnUrl}?success=true`,
		cancel_url: `${returnUrl}?canceled=true`
	})

	return checkoutSession.url!
}

export async function createBillingPortalSession(
	userId: string,
	returnUrl: string
): Promise<string> {
	const sub = await db.query.subscription.findFirst({
		where: eq(subscription.userId, userId)
	})
	if (!sub?.stripeCustomerId) throw new Error('No Stripe customer found')

	const session = await stripe.billingPortal.sessions.create({
		customer: sub.stripeCustomerId,
		return_url: returnUrl
	})

	return session.url
}

export async function isSubscribed(userId: string): Promise<boolean> {
	const sub = await db.query.subscription.findFirst({
		where: eq(subscription.userId, userId)
	})
	return sub?.status === 'active' || sub?.status === 'trialing'
}
