import { Reveal } from "@/components/reveal"
import { occasions } from "@/lib/bouquets"

export function Occasions() {
	return (
		<section id="occasions" className="bg-sand py-20 md:py-30">
			<div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
				<Reveal>
					<div className="mb-14 flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
						<div>
							<p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-taupe">
								Reasons to send
							</p>
							<h2 className="mt-3.5 max-w-[16ch] font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]">
								For every kind of today
							</h2>
						</div>
						<p className="max-w-[34ch] text-[var(--ink-60)]">
							Not every bouquet marks a milestone. Some just say you were thinking of someone.
						</p>
					</div>
				</Reveal>
				<Reveal>
					<div className="grid gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">
						{occasions.map((o) => (
							<div
								key={o.no}
								className="group flex min-h-[220px] flex-col justify-between bg-sand p-8 transition-colors duration-300 hover:bg-espresso"
							>
								<span className="text-[12px] tracking-[0.14em] text-taupe group-hover:text-paper/70">
									{o.no}
								</span>
								<div>
									<h3 className="mb-2 font-display text-[1.6rem] font-bold uppercase tracking-[-0.02em] group-hover:text-paper">
										{o.title}
									</h3>
									<p className="text-[14px] text-[var(--ink-60)] group-hover:text-paper/70">{o.copy}</p>
								</div>
							</div>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	)
}
