import Link from "next/link"
import { Logo } from "@/components/logo"

const nav = [
	{ href: "#blooms", label: "Bouquets" },
	{ href: "#build", label: "Build yours" },
	{ href: "#occasions", label: "Occasions" },
	{ href: "#how", label: "How it works" },
]

export function SiteHeader() {
	return (
		<header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-paper/80 backdrop-blur-md">
			<div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center justify-between px-5 sm:px-8">
				<Link href="#top" aria-label="Wilda home">
					<Logo />
				</Link>
				<nav className="hidden gap-9 md:flex">
					{nav.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="group relative text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--ink-60)] transition-colors hover:text-espresso"
						>
							{item.label}
							<span className="absolute -bottom-0.5 left-0 h-px w-0 bg-espresso transition-all duration-300 group-hover:w-full" />
						</Link>
					))}
				</nav>
				<Link
					href="#build"
					className="inline-flex items-center justify-center bg-espresso px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-paper transition-transform hover:-translate-y-0.5"
				>
					Order now
				</Link>
			</div>
		</header>
	)
}
