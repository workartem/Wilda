"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type RevealProps = {
	children: React.ReactNode
	className?: string
	delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
	const ref = useRef<HTMLDivElement>(null)
	const [shown, setShown] = useState(false)

	useEffect(() => {
		const node = ref.current
		if (!node) return
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setShown(true)
						observer.unobserve(entry.target)
					}
				}
			},
			{ threshold: 0.14 },
		)
		observer.observe(node)
		return () => observer.disconnect()
	}, [])

	return (
		<div
			ref={ref}
			className={cn("reveal", className)}
			data-in={shown}
			style={delay ? { transitionDelay: `${delay}ms` } : undefined}
		>
			{children}
		</div>
	)
}
