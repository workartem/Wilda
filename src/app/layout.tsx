import type { Metadata } from "next"
import { Bricolage_Grotesque, Hanken_Grotesk, Fraunces } from "next/font/google"
import "./globals.css"

const bricolage = Bricolage_Grotesque({
	subsets: ["latin"],
	variable: "--font-bricolage",
	weight: ["400", "600", "700", "800"],
	display: "swap",
})

const hanken = Hanken_Grotesk({
	subsets: ["latin"],
	variable: "--font-hanken",
	weight: ["400", "500", "600"],
	display: "swap",
})

const fraunces = Fraunces({
	subsets: ["latin"],
	variable: "--font-fraunces",
	weight: ["400"],
	style: ["italic"],
	display: "swap",
})

export const metadata: Metadata = {
	title: "Wilda — flower studio",
	description:
		"Wilda is a small studio of local florists. Hand-tied seasonal bouquets, delivered the same day.",
	openGraph: {
		title: "Wilda — flower studio",
		description: "Hand-tied seasonal bouquets, delivered the same day.",
		type: "website",
	},
}

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`${bricolage.variable} ${hanken.variable} ${fraunces.variable}`}>
			<body className="font-body bg-paper text-espresso">{children}</body>
		</html>
	)
}
