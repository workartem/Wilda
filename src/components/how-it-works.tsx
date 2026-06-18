import { Reveal } from "@/components/reveal"
import { steps } from "@/lib/bouquets"

export function HowItWorks() {
	return (
		<section id="how" className="py-20 md:py-30">
			<div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
				<Reveal>
					<div className="mb-14 flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
						<div>
							<p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-taupe">
								How it works
							</p>
							<h2 className="mt-3.5 max-w-[16ch] font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]">
								Three steps, same day
							</h2>
						</div>
						<p className="max-w-[34ch] text-[var(--ink-60)]">
							Order before 2pm and it arrives this afternoon. After that, first thing tomorrow.
						</p>
					</div>
				</Reveal>
				<Reveal>
					<div className="grid border-t border-[var(--hairline)] md:grid-cols-3">
						{steps.map((s) => (
							<div
								key={s.idx}
								className="border-b border-[var(--hairline)] py-9 md:border-r md:border-b-0 md:pr-9 md:last:border-r-0"
							>
								<span className="font-display text-[16px] font-bold tracking-[0.08em] text-terracotta">
									{s.idx}
								</span>
								<h3 className="mt-4.5 mb-2.5 font-display text-[1.5rem] font-bold uppercase tracking-[-0.02em]">
									{s.title}
								</h3>
								<p className="max-w-[32ch] text-[15px] text-[var(--ink-60)]">{s.copy}</p>
							</div>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	)
}
