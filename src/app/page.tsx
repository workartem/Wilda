import { BouquetBuilder } from "@/components/bouquet-builder"
import { Collection } from "@/components/collection"
import { Cta } from "@/components/cta"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { Marquee } from "@/components/marquee"
import { Occasions } from "@/components/occasions"
import { Quote } from "@/components/quote"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
	return (
		<>
			<SiteHeader />
			<main>
				<Hero />
				<Marquee />
				<Collection />
				<BouquetBuilder />
				<Occasions />
				<HowItWorks />
				<Quote />
				<Cta />
			</main>
			<SiteFooter />
		</>
	)
}
