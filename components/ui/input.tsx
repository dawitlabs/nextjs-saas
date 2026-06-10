'use client'

import { cn } from '@/lib/utils/cn'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
	return (
		<input
			className={cn(
				'w-full h-9 px-3 text-sm text-ink bg-paper border border-border',
				'placeholder:text-ink-subtle',
				'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-0 focus:border-accent',
				'disabled:opacity-50 disabled:cursor-not-allowed',
				className
			)}
			{...props}
		/>
	)
}
