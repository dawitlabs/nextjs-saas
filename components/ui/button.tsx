'use client'

import { cn } from '@/lib/utils/cn'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: 'default' | 'secondary' | 'ghost' | 'destructive'
	size?: 'default' | 'sm' | 'lg' | 'icon'
	loading?: boolean
}

export function Button({
	variant = 'default',
	size = 'default',
	loading = false,
	className,
	children,
	disabled,
	...props
}: ButtonProps) {
	return (
		<button
			disabled={disabled || loading}
			className={cn(
				'inline-flex items-center justify-center font-medium whitespace-nowrap transition-colors cursor-pointer',
				'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1',
				'disabled:opacity-50 disabled:cursor-not-allowed',
				variant === 'default' && 'bg-ink text-paper hover:bg-ink-muted',
				variant === 'secondary' && 'border border-border bg-surface text-ink hover:bg-border',
				variant === 'ghost' && 'text-ink hover:bg-surface',
				variant === 'destructive' && 'bg-danger text-paper hover:opacity-90',
				size === 'default' && 'h-9 px-4 text-sm',
				size === 'sm' && 'h-7 px-3 text-xs',
				size === 'lg' && 'h-11 px-6 text-base',
				size === 'icon' && 'h-9 w-9',
				className
			)}
			{...props}
		>
			{loading ? (
				<>
					<svg
						className="mr-2 h-3 w-3 animate-spin"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
						<path
							className="opacity-75"
							fill="currentColor"
							d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
						/>
					</svg>
					{children}
				</>
			) : (
				children
			)}
		</button>
	)
}
