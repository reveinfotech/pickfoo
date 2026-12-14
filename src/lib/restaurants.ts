import type { Restaurant } from "@/lib/api";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

const TYPE_LABELS: Record<string, string> = {
	restaurant: "Restaurant",
	cafe: "Café",
	coolbar: "Juices & shakes",
	hotbar: "Snacks & tea",
	bakery: "Bakery",
	home_made: "Home-made",
};

export function typeLabels(r: Restaurant): string[] {
	const labels = r.types.map((t) => TYPE_LABELS[t]).filter(Boolean);
	if (r.isPureVeg) labels.unshift("Pure veg");
	return labels.slice(0, 3);
}

/** Show a rating only once it means something. */
export function showRating(r: Restaurant): boolean {
	return r.numReviews >= 5 && r.rating >= 4;
}

export function isNew(r: Restaurant): boolean {
	return r.numReviews < 3;
}

/** Bayesian-ish score so 5★ from one review doesn't outrank 4.5★ from twenty. */
function score(r: Restaurant): number {
	const prior = 3.8;
	const weight = 5;
	return (r.rating * r.numReviews + prior * weight) / (r.numReviews + weight);
}

/** Open first, then best-rated, then those with a photo. */
export function rankRestaurants(list: Restaurant[]): Restaurant[] {
	return [...list].sort(
		(a, b) =>
			Number(b.isOpen) - Number(a.isOpen) ||
			Number(Boolean(b.image)) - Number(Boolean(a.image)) ||
			score(b) - score(a) ||
			a.name.localeCompare(b.name),
	);
}

/** Opens the restaurant in the app (or the store if the app isn't installed). */
export function restaurantAppLink(r: Restaurant): string {
	return `${SITE_URL}/go/r/${r.id}`;
}

function to12h(hhmm: string): string {
	const [h, m] = hhmm.split(":").map(Number);
	if (Number.isNaN(h)) return hhmm;
	const suffix = h >= 12 ? "pm" : "am";
	const hour = h % 12 || 12;
	return m ? `${hour}:${String(m).padStart(2, "0")} ${suffix}` : `${hour} ${suffix}`;
}

/** Today's hours in India time, e.g. "11 am – 10 pm". */
export function todaysHours(r: Restaurant, now = new Date()): string | null {
	const day = new Date(
		now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
	).getDay();
	const today = r.openingHours.find((h) => h.day === day);
	if (!today) return null;
	if (today.isClosed) return "Closed today";
	return `${to12h(today.openTime)} – ${to12h(today.closeTime)}`;
}

const DAY_NAMES = [
	"Sunday",
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
];

// Only what the restaurant type itself tells us; no guessing a cuisine.
const CUISINE_HINTS: Record<string, string> = {
	bakery: "Bakery",
	cafe: "Cafe",
	coolbar: "Juices and shakes",
};

export function restaurantSchema(r: Restaurant) {
	const hours = r.openingHours
		.filter((h) => !h.isClosed)
		.map((h) => ({
			"@type": "OpeningHoursSpecification",
			dayOfWeek: `https://schema.org/${DAY_NAMES[h.day]}`,
			opens: h.openTime,
			closes: h.closeTime,
		}));
	const cuisines = [
		...new Set(r.types.map((t) => CUISINE_HINTS[t]).filter(Boolean)),
	];
	return {
		"@type": r.types.includes("bakery") && r.types.length === 1 ? "Bakery" : "Restaurant",
		name: r.name,
		...(r.description ? { description: r.description.replace(/\s+/g, " ") } : {}),
		...(r.image ? { image: r.image } : {}),
		url: absoluteUrl(`/restaurants#${slugify(r.name)}`),
		address: {
			"@type": "PostalAddress",
			...(r.street ? { streetAddress: r.street } : {}),
			addressLocality: r.locality,
			addressRegion: "Kerala",
			addressCountry: "IN",
		},
		...(r.lat && r.lng
			? { geo: { "@type": "GeoCoordinates", latitude: r.lat, longitude: r.lng } }
			: {}),
		...(cuisines.length ? { servesCuisine: cuisines } : {}),
		...(hours.length ? { openingHoursSpecification: hours } : {}),
		hasMenu: restaurantAppLink(r),
		potentialAction: {
			"@type": "OrderAction",
			target: restaurantAppLink(r),
			deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
		},
	};
}

export function restaurantListSchema(list: Restaurant[], name: string) {
	return {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name,
		numberOfItems: list.length,
		itemListElement: list.map((r, i) => ({
			"@type": "ListItem",
			position: i + 1,
			item: restaurantSchema(r),
		})),
	};
}

export function slugify(s: string): string {
	return s
		.toLowerCase()
		.replace(/&/g, " and ")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
}
