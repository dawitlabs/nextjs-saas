'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

export default function Home() {
	const [email, setEmail] = useState('')
	const [loading, setLoading] = useState(false)

	function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
		e.preventDefault()
		setLoading(true)
		setTimeout(() => setLoading(false), 2000)
	}

	return (
		<div className="min-h-screen bg-paper">
			<header className="border-b border-border px-6 py-3 flex items-center justify-between">
				<span className="font-mono text-sm font-semibold tracking-tight text-ink">nextjs-saas</span>
				<nav className="flex items-center gap-1">
					<Button variant="ghost" size="sm">Docs</Button>
					<Button variant="ghost" size="sm">Sign in</Button>
					<Button size="sm">Get started</Button>
				</nav>
			</header>

			<main className="mx-auto max-w-2xl px-6 py-24">
				<div className="mb-4 flex items-center gap-2">
					<Badge variant="muted" mono>v0.1.0</Badge>
					<Badge variant="success">ready</Badge>
				</div>

				<h1 className="mb-4 text-5xl font-black tracking-tighter leading-none text-ink">
					Ship your SaaS<br />faster.
				</h1>

				<p className="mb-10 text-base text-ink-muted leading-relaxed max-w-lg">
					Next.js 16 + Turso + Better Auth + Resend + Stripe. Everything wired. Nothing placeholder.
				</p>

				<div className="mb-10 border border-border bg-surface p-4 font-mono text-xs text-ink-muted">
					<div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
						<span className="text-ink-subtle">stack</span>
					</div>
					{[
						['auth', 'better-auth + magic link + google oauth'],
						['db', 'turso · libsql · drizzle orm'],
						['email', 'resend'],
						['billing', 'stripe subscriptions'],
						['deploy', 'vercel · app router']
					].map(([key, val]) => (
						<div key={key} className="flex gap-4 py-1">
							<span className="w-16 shrink-0 text-ink-subtle">{key}</span>
							<span className="text-ink">{val}</span>
						</div>
					))}
				</div>

				<form
					className="border border-border p-6 bg-surface"
					onSubmit={handleSubmit}
				>
					<p className="mb-1 text-sm font-medium text-ink">Sign in with magic link</p>
					<p className="mb-4 text-xs text-ink-muted">
						Replace <code className="text-ink">sendMagicLink</code> in{' '}
						<code className="text-ink">lib/server/auth.ts</code> with your Resend key.
					</p>
					<div className="flex gap-2">
						<Input
							type="email"
							placeholder="you@example.com"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							className="min-w-0"
						/>
						<Button type="submit" loading={loading} className="shrink-0 whitespace-nowrap">
							{loading ? 'Sending…' : 'Send link'}
						</Button>
					</div>
				</form>
			</main>
		</div>
	)
}
