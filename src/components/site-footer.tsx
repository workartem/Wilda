import Link from "next/link"
import { Logo } from "@/components/logo"

const columns = [
	{
		title: "Shop",
		links: [
			{ href: "#blooms", label: "This week's blooms" },
			{ href: "#build", label: "Build your bouquet" },
			{ href: "#occasions", label: "By occasion" },
			{ href: "#", label: "Gift cards" },
		],
	},
	{
		title: "Studio",
		links: [
			{ href: "#", label: "Our florists" },
			{ href: "#", label: "Sourcing" },
			{ href: "#", label: "Journal" },
			{ href: "#", label: "Contact" },
		],
	},
	{
		title: "Visit",
		links: [
			{ href: "#", label: "14 Garden Row" },
			{ href: "#", label: "Open 8–6, daily" },
			{ href: "#", label: "hello@wilda.studio" },
		],
	},
]

export function SiteFooter() {
	return (
		<footer className="border-t border-[var(--hairline)] pt-14 pb-10">
			<div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
				<div className="flex flex-wrap justify-between gap-10">
					<div className="max-w-[280px]">
						<Logo className="mb-3.5" />
						<p className="text-[15px] text-[var(--ink-60)]">
							A small studio of local florists, growing and delivering seasonal blooms daily.
						</p>
					</div>
					{columns.map((col) => (
						<div key={col.title}>
							<h4 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-taupe">
								{col.title}
							</h4>
							{col.links.map((link) => (
								<Link
									key={link.label}
									href={link.href}
									className="mb-2.5 block text-[15px] text-[var(--ink-60)] transition-colors hover:text-espresso"
								>
									{link.label}
								</Link>
							))}
						</div>
					))}
				</div>
				<div className="mt-12 flex flex-wrap justify-between gap-2.5 border-t border-[var(--hairline)] pt-6 text-[13px] text-[var(--ink-40)]">
					<span>© 2026 Wilda Studio. All rights reserved.</span>
					<span>Grown for the moment.</span>
				</div>
			</div>
		</footer>
	)
}
