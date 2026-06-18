import type { CSSProperties } from "react"

export function cn(...classes: Array<string | false | null | undefined>): string {
	return classes.filter(Boolean).join(" ")
}

export function formatPrice(value: number): string {
	return `$${value.toFixed(2)}`
}

export function bg(color: string): CSSProperties {
	return { backgroundColor: color }
}
