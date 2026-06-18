export type Bouquet = {
	id: string
	name: string
	blurb: string
	price: string
	image: string
	alt: string
	swatches: string[]
}

export const featured: Bouquet[] = [
	{
		id: "sunny-tulips",
		name: "Sunny Tulips",
		blurb:
			"A bright gather of fresh orange tulips — warmth, joy, and a touch of sunshine for any room.",
		price: "$17.60",
		image: "/flowers/tulips.jpg",
		alt: "Bouquet of orange tulips on a cream background",
		swatches: ["#C0552B", "#E0A23B", "#D86C8E"],
	},
	{
		id: "peach-hour",
		name: "Peach Hour",
		blurb:
			"Garden roses and ranunculus in soft coral — a quiet, generous bunch for the people you adore.",
		price: "$32.00",
		image: "/flowers/roses.jpg",
		alt: "Bouquet of peach garden roses on a cream background",
		swatches: ["#E89B7E", "#EBC6A0", "#C0552B"],
	},
	{
		id: "ember-field",
		name: "Ember Field",
		blurb:
			"Rust dahlias, hellebore, and dried grasses gathered in a stoneware vessel. Made to keep.",
		price: "$44.00",
		image: "/flowers/mixed.jpg",
		alt: "Autumnal mixed bouquet in a ceramic vase",
		swatches: ["#9A5A36", "#766161", "#C0552B"],
	},
]

export type BuilderColor = {
	key: string
	name: string
	label: string
	hex: string
	image: string
}

export const builderColors: BuilderColor[] = [
	{ key: "terracotta", name: "Sunny Tulips", label: "Terracotta", hex: "#C0552B", image: "/flowers/tulips.jpg" },
	{ key: "amber", name: "Ember Field", label: "Amber", hex: "#E0A23B", image: "/flowers/mixed.jpg" },
	{ key: "blush", name: "Peach Hour", label: "Blush", hex: "#E89B7E", image: "/flowers/roses.jpg" },
]

export type BuilderSize = {
	size: string
	price: number
	stems: string
}

export const builderSizes: BuilderSize[] = [
	{ size: "S", price: 17.6, stems: "9 stems" },
	{ size: "M", price: 26.4, stems: "15 stems" },
	{ size: "L", price: 38.9, stems: "24 stems" },
]

export const occasions = [
	{ no: "01", title: "Birthdays", copy: "Make the day arrive in colour, an hour before the candles." },
	{ no: "02", title: "Love", copy: "Anniversaries, first dates, and the ordinary Tuesdays in between." },
	{ no: "03", title: "Gratitude", copy: "A thank-you that lasts longer than the words ever could." },
	{ no: "04", title: "Just today", copy: "No reason needed. Flowers are a good enough occasion on their own." },
]

export const steps = [
	{ idx: "01", title: "Choose", copy: "Browse the weekly edit or build your own from the season's freshest stems." },
	{ idx: "02", title: "Personalize", copy: "Pick a palette and size, then add a handwritten note for the person who matters." },
	{ idx: "03", title: "We deliver", copy: "A local florist ties it by hand and brings it to the door, same day, with care." },
]
