import Image from "next/image"
import Link from "next/link"

const meta = [
	{ num: "2 hrs", label: "Avg. delivery" },
	{ num: "40+", label: "Seasonal stems" },
	{ num: "4.9", label: "Florist rating" },
]

export function Hero() {
	return (
		<section id="top" className="relative">
			<div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
				<div className="grid items-stretch gap-0 md:min-h-[calc(100vh-72px)] md:grid-cols-[1.05fr_0.95fr]">
					<div className="order-2 flex flex-col justify-center py-10 md:order-1 md:py-16 md:pr-16">
						<p className="mb-7 text-[12px] font-semibold uppercase tracking-[0.32em] text-taupe">
							Local florists · Same-day delivery
						</p>
						<h1 className="mb-7 font-display text-[clamp(3.25rem,8.2vw,8rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em]">
							Grown<br />
							<span className="font-normal">for the</span> moment
						</h1>
						<p className="mb-10 max-w-[30ch] text-[1.18rem] leading-relaxed text-[var(--ink-60)]">
							Celebrate birthdays, love, gratitude, or simply today. Beautiful blooms,
							curated by local florists and delivered with care.
						</p>
						<div className="flex flex-wrap items-center gap-3.5">
							<Link
								href="#build"
								className="inline-flex items-center justify-center border border-espresso bg-espresso px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.06em] text-paper transition-transform hover:-translate-y-0.5"
							>
								Get started
							</Link>
							<Link
								href="#blooms"
								className="inline-flex items-center justify-center border border-espresso px-7 py-3.5 text-[14px] font-semibold uppercase tracking-[0.06em] text-espresso transition-colors hover:bg-espresso hover:text-paper"
							>
								Browse bouquets
							</Link>
						</div>
						<div className="mt-11 flex gap-9">
							{meta.map((m) => (
								<div key={m.label}>
									<div className="font-display text-[1.85rem] font-bold tracking-[-0.02em]">{m.num}</div>
									<div className="mt-1 text-[12px] uppercase tracking-[0.14em] text-taupe">{m.label}</div>
								</div>
							))}
						</div>
					</div>

					<div className="relative order-1 h-[56vh] overflow-hidden md:order-2 md:h-auto">
						<Image
							src="/flowers/hero-lily.jpg"
							alt="Close-up of a vivid orange amaryllis bloom"
							fill
							priority
							sizes="(max-width: 768px) 100vw, 50vw"
							className="object-cover object-[30%_40%]"
						/>
						<span className="absolute bottom-7 left-7 z-10 bg-paper px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-espresso">
							In season · Amaryllis
						</span>
					</div>
				</div>
			</div>
		</section>
	)
}
