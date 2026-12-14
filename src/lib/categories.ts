import type { Category } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

/**
 * Link that opens the customer app on the search tab filtered by this
 * category (`/go/c/{slug}`, handled by `DeepLinkCategory` in the app).
 * Without the app installed it shows the /go download page.
 */
export function categoryAppLink(c: Pick<Category, "slug">): string {
	return `${SITE_URL}/go/c/${encodeURIComponent(c.slug)}`;
}

/** Most-ordered categories first; anything not listed follows by name. */
const FEATURED_ORDER = [
	"biriyani",
	"alfaham",
	"shawaya",
	"manthi",
	"broasted-chicken",
	"burgers",
	"pizza",
	"fried-roasted",
	"chinese",
	"rolls-wraps",
	"shakes",
	"juices",
	"desserts",
	"bakery",
	"sandwiches",
	"momos",
	"curries",
	"fries",
];

/** Kept at the end: offers, pantry items and single-product tubs. */
const LAST = new Set([
	"combos",
	"spices",
	"nuts",
	"dry-fruits",
	"dips",
	"ambalyh",
	"koushri",
	"lau-a",
	"qashtuta",
	"salankatia",
]);

function rank(slug: string): number {
	const i = FEATURED_ORDER.indexOf(slug);
	if (i >= 0) return i;
	return LAST.has(slug) ? 2000 : 1000;
}

/** Top-level categories that have an image, best-known first. */
export function topCategories(categories: Category[]): Category[] {
	return categories
		.filter((c) => !c.parentId && c.image)
		.sort((a, b) => rank(a.slug) - rank(b.slug) || a.name.localeCompare(b.name));
}
