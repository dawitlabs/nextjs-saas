import { cn } from '@/lib/utils/cn'
import type { HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
	variant?: 'default' | 'muted' | 'success' | 'warning' | 'danger' | 'accent'
	mono?: boolean
}

export function Badge({
	variant = 'default',
	mono = false,
	className,
	children,
	...props
}: BadgeProps) {
	return (
		<span
			className={cn(
				'inline-flex items-center px-2 py-0.5 text-xs font-medium border',
				mono && 'font-mono',
				variant === 'default' && 'border-border text-ink bg-surface',
				variant === 'muted' && 'border-transparent text-ink-muted bg-surface',
				variant === 'success' && 'border-success/30 text-success bg-success/8',
				variant === 'warning' && 'border-warning/30 text-warning bg-warning/8',
				variant === 'danger' && 'border-danger/30 text-danger bg-danger/8',
				variant === 'accent' && 'border-accent/30 text-accent bg-accent/8',
				className
			)}
			{...props}
		>
			{children}
		</span>
	)
}
