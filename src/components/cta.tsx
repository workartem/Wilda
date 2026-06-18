import Link from "next/link"
import { Reveal } from "@/components/reveal"

export function Cta() {
	return (
		<section className="py-20 md:py-30">
			<div className="mx-auto w-full max-w-[1240px] px-5 text-center sm:px-8">
				<Reveal>
					<h2 className="mb-4.5 font-display text-[clamp(2.5rem,7vw,6.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em]">
						Send something
						<br />
						beautiful
					</h2>
					<p className="mx-auto mb-9 max-w-[38ch] text-[var(--ink-60)]">
						Same-day delivery on every order placed before 2pm. Start with this week&apos;s blooms
						or build your own.
					</p>
					<Link
						href="#build"
						className="inline-flex items-center justify-center border border-espresso bg-espresso px-8 py-4 text-[14px] font-semibold uppercase tracking-[0.06em] text-paper transition-transform hover:-translate-y-0.5"
					>
						Get started
					</Link>
				</Reveal>
			</div>
		</section>
	)
}
