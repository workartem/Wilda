const items = [
	"Same-day delivery",
	"Locally sourced stems",
	"Hand-tied by florists",
	"A note in every box",
]

export function Marquee() {
	return (
		<div className="overflow-hidden bg-espresso text-paper" aria-hidden="true">
			<div className="flex w-max animate-marquee gap-14 py-4 whitespace-nowrap">
				{[0, 1].map((group) => (
					<div key={group} className="flex gap-14">
						{items.map((item) => (
							<span
								key={`${group}-${item}`}
								className="inline-flex items-center gap-14 text-[13px] font-medium uppercase tracking-[0.22em]"
							>
								<span className="text-terracotta-soft">✿</span>
								{item}
							</span>
						))}
					</div>
				))}
			</div>
		</div>
	)
}
