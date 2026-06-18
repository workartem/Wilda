import { Reveal } from "@/components/reveal"

export function Quote() {
	return (
		<section className="bg-espresso text-paper">
			<div className="mx-auto w-full max-w-[1240px] px-5 py-28 text-center sm:px-8 md:py-32">
				<Reveal>
					<blockquote className="mx-auto max-w-[18ch] font-display text-[clamp(1.75rem,4.4vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em]">
						The tulips arrived an hour after I ordered — still cool from the{" "}
						<em className="font-serif italic text-terracotta-soft">cooler</em>, still impossibly
						bright.
					</blockquote>
					<div className="mt-10 text-[13px] uppercase tracking-[0.18em] text-paper/60">
						Mara L. · Repeat customer
					</div>
				</Reveal>
			</div>
		</section>
	)
}
