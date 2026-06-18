"use client"

import Image from "next/image"
import { useCallback, useMemo, useRef, useState } from "react"
import { builderColors, builderSizes } from "@/lib/bouquets"
import { bg, cn, formatPrice } from "@/lib/utils"

export function BouquetBuilder() {
	const [colorKey, setColorKey] = useState(builderColors[0].key)
	const [sizeKey, setSizeKey] = useState(builderSizes[0].size)
	const [toast, setToast] = useState<string | null>(null)
	const timer = useRef<number | undefined>(undefined)

	const color = useMemo(
		() => builderColors.find((c) => c.key === colorKey) ?? builderColors[0],
		[colorKey],
	)
	const size = useMemo(
		() => builderSizes.find((s) => s.size === sizeKey) ?? builderSizes[0],
		[sizeKey],
	)

	const addToCart = useCallback(() => {
		setToast(`${color.name} (${formatPrice(size.price)}) added \u2014 tied fresh this morning.`)
		window.clearTimeout(timer.current)
		timer.current = window.setTimeout(() => setToast(null), 2600)
	}, [color.name, size.price])

	return (
		<section id="build" className="bg-sage">
			<div className="grid min-h-[600px] items-stretch md:grid-cols-[0.9fr_1.1fr]">
				<div className="relative h-80 overflow-hidden bg-paper md:h-auto">
					<Image
						key={color.image}
						src={color.image}
						alt={`${color.name} preview`}
						fill
						sizes="(max-width: 768px) 100vw, 45vw"
						className="object-cover"
					/>
				</div>

				<div className="flex flex-col justify-center bg-paper p-7 sm:p-11 lg:p-16">
					<p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.32em] text-taupe">
						Build your bouquet
					</p>
					<h2 className="mb-3.5 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]">
						{color.name}
					</h2>
					<p className="mb-8 max-w-[40ch] text-[var(--ink-60)]">
						Pick a palette and a size. We&apos;ll tie it fresh this morning and deliver it today,
						with a handwritten note inside.
					</p>

					<div className="mb-7">
						<div className="mb-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-taupe">
							Flowers color
						</div>
						<div className="flex gap-3.5">
							{builderColors.map((c) => (
								<button
									key={c.key}
									type="button"
									aria-pressed={c.key === colorKey}
									aria-label={c.label}
									onClick={() => setColorKey(c.key)}
									className={cn(
										"h-10 w-10 rounded-full border-2 transition-transform hover:scale-110",
										c.key === colorKey ? "border-espresso" : "border-transparent",
									)}
									style={bg(c.hex)}
								/>
							))}
						</div>
					</div>

					<div className="mb-7">
						<div className="mb-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-taupe">
							Bouquet size
						</div>
						<div className="flex gap-3">
							{builderSizes.map((s) => (
								<button
									key={s.size}
									type="button"
									aria-pressed={s.size === sizeKey}
									onClick={() => setSizeKey(s.size)}
									className={cn(
										"flex min-w-[56px] flex-col items-center gap-0.5 border px-4 py-3 text-[15px] font-semibold transition-colors",
										s.size === sizeKey
											? "border-espresso bg-espresso text-paper"
											: "border-[var(--hairline)] bg-transparent",
									)}
								>
									<span>{s.size}</span>
									<span
										className={cn(
											"text-[10px] font-medium uppercase tracking-[0.1em]",
											s.size === sizeKey ? "text-paper/70" : "text-[var(--ink-40)]",
										)}
									>
										{s.stems}
									</span>
								</button>
							))}
						</div>
					</div>

					<div className="mt-3 flex flex-col items-stretch justify-between gap-5 border-t border-[var(--hairline)] pt-6 sm:flex-row sm:items-center">
						<div>
							<div className="mb-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-taupe">
								Final price
							</div>
							<div className="font-display text-[2.35rem] font-bold tracking-[-0.02em]">
								{formatPrice(size.price)}
							</div>
						</div>
						<button
							type="button"
							onClick={addToCart}
							className="inline-flex items-center justify-center border border-espresso bg-espresso px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.06em] text-paper transition-transform hover:-translate-y-0.5"
						>
							Add to cart
						</button>
					</div>
				</div>
			</div>

			<div
				aria-live="polite"
				className={cn(
					"fixed bottom-8 left-1/2 z-[80] -translate-x-1/2 bg-espresso px-6 py-4 text-[14px] text-paper transition-transform duration-500",
					toast ? "translate-y-0" : "translate-y-[160%]",
				)}
			>
				{toast ?? ""}
			</div>
		</section>
	)
}
