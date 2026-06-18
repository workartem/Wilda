import { cn } from "@/lib/utils"

type LogoProps = {
	className?: string
	wordmark?: boolean
	tone?: "ink" | "paper"
	petal?: string
}

export function Logo({ className, wordmark = true, tone = "ink", petal = "#C0552B" }: LogoProps) {
	const centerColor = tone === "paper" ? "#F3EFE6" : "#1C0101"
	const wordColor = tone === "paper" ? "text-paper" : "text-espresso"

	return (
		<span className={cn("inline-flex items-center gap-2.5", className)}>
			<svg
				width="26"
				height="26"
				viewBox="0 0 120 120"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				role="img"
				aria-label="Wilda"
				className="shrink-0"
			>
				<g fill={petal}>
					<ellipse cx="60" cy="30" rx="15" ry="26" />
					<ellipse cx="60" cy="30" rx="15" ry="26" transform="rotate(72 60 60)" />
					<ellipse cx="60" cy="30" rx="15" ry="26" transform="rotate(144 60 60)" />
					<ellipse cx="60" cy="30" rx="15" ry="26" transform="rotate(216 60 60)" />
					<ellipse cx="60" cy="30" rx="15" ry="26" transform="rotate(288 60 60)" />
				</g>
				<circle cx="60" cy="60" r="12" fill={centerColor} />
			</svg>
			{wordmark ? (
				<span
					className={cn(
						"font-display text-[1.35rem] font-extrabold uppercase tracking-[-0.04em]",
						wordColor,
					)}
				>
					Wilda
				</span>
			) : null}
		</span>
	)
}
