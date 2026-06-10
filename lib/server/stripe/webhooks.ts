import { eq } from 'drizzle-orm'
import type Stripe from 'stripe'
import { db } from '../db'
import { subscription } from '../db/schema'

export async function handleWebhookEvent(event: Stripe.Event) {
	switch (event.type) {
		case 'customer.subscription.created':
		case 'customer.subscription.updated': {
			const sub = event.data.object as Stripe.Subscription
			const userId = sub.metadata?.userId
			if (!userId) break

			// API v2026: current_period_end removed — use billing_schedules
			const periodEnd =
				(sub as unknown as { billing_schedules?: { bill_until?: { computed_timestamp?: number } }[] })
					.billing_schedules?.[0]?.bill_until?.computed_timestamp

			await db
				.insert(subscription)
				.values({
					id: crypto.randomUUID(),
					userId,
					stripeSubscriptionId: sub.id,
					stripePriceId: sub.items.data[0]?.price.id,
					status: sub.status,
					currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null,
					cancelAtPeriodEnd: sub.cancel_at_period_end,
					createdAt: new Date(),
					updatedAt: new Date()
				})
				.onConflictDoUpdate({
					target: subscription.userId,
					set: {
						stripeSubscriptionId: sub.id,
						stripePriceId: sub.items.data[0]?.price.id,
						status: sub.status,
						currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null,
						cancelAtPeriodEnd: sub.cancel_at_period_end,
						updatedAt: new Date()
					}
				})
			break
		}

		case 'customer.subscription.deleted': {
			const sub = event.data.object as Stripe.Subscription
			await db
				.update(subscription)
				.set({ status: 'canceled', updatedAt: new Date() })
				.where(eq(subscription.stripeSubscriptionId, sub.id))
			break
		}

		case 'invoice.payment_failed': {
			const invoice = event.data.object as Stripe.Invoice
			// API v2026: invoice.subscription removed — use invoice.parent?.subscription_details?.subscription
			const subId = (
				invoice as unknown as {
					parent?: { subscription_details?: { subscription?: string } }
				}
			).parent?.subscription_details?.subscription
			if (!subId) break

			await db
				.update(subscription)
				.set({ status: 'past_due', updatedAt: new Date() })
				.where(eq(subscription.stripeSubscriptionId, subId))
			break
		}
	}
}
