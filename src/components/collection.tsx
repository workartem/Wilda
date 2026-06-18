import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { featured } from "@/lib/bouquets"
import { bg } from "@/lib/utils"

export function Collection() {
	return (
		<section id="blooms" className="py-20 md:py-30">
			<div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
				<Reveal>
					<div className="mb-14 flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
						<div>
							<p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-taupe">
								This week&apos;s blooms
							</p>
							<h2 className="mt-3.5 max-w-[16ch] font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]">
								Fresh from the bench
							</h2>
						</div>
						<p className="max-w-[34ch] text-[var(--ink-60)]">
							A short, seasonal edit. We cut what&apos;s at its peak, tie it by hand, and send it
							the same day.
						</p>
					</div>
				</Reveal>

				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{featured.map((b, i) => (
						<Reveal key={b.id} delay={i * 90}>
							<article className="group flex h-full flex-col bg-sand p-[22px] transition-transform duration-300 hover:-translate-y-1.5">
								<div className="mb-5 aspect-square overflow-hidden bg-paper">
									<Image
										src={b.image}
										alt={b.alt}
										width={600}
										height={600}
										className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
									/>
								</div>
								<div className="flex items-baseline justify-between">
									<h3 className="font-display text-[1.4rem] font-bold uppercase tracking-[-0.01em]">
										{b.name}
									</h3>
									<span className="text-[1.1rem] font-semibold">{b.price}</span>
								</div>
								<p className="mt-2.5 mb-[18px] text-[15px] text-[var(--ink-60)]">{b.blurb}</p>
								<div className="mt-auto flex gap-2">
									{b.swatches.map((s) => (
										<span
											key={s}
											className="h-4 w-4 rounded-full border border-[var(--hairline)]"
											style={bg(s)}
										/>
									))}
								</div>
							</article>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	)
}
