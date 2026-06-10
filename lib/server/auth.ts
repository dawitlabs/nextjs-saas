import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { nextCookies } from 'better-auth/next-js'
import { magicLink } from 'better-auth/plugins/magic-link'
import { db } from './db'
import { sendEmail } from './email'
import { magicLinkEmail } from './email/templates/magic-link'

export const auth = betterAuth({
	secret: process.env.AUTH_SECRET,
	baseURL: process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL,
	database: drizzleAdapter(db, { provider: 'sqlite' }),
	socialProviders: {
		...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
			? {
					google: {
						clientId: process.env.GOOGLE_CLIENT_ID,
						clientSecret: process.env.GOOGLE_CLIENT_SECRET
					}
				}
			: {})
	},
	plugins: [
		nextCookies(),
		magicLink({
			sendMagicLink: async ({ email, url }) => {
				const appName = process.env.NEXT_PUBLIC_APP_NAME ?? 'App'
				await sendEmail({
					to: email,
					subject: `Sign in to ${appName}`,
					html: magicLinkEmail({ url, appName })
				})
			}
		})
	]
})

export type Session = typeof auth.$Infer.Session
