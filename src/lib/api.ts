const API_BASE = (
	process.env.PICKFOO_API_URL || "https://api.pickfoo.in/admin/api/v1"
).replace(/\/$/, "");

export type SiteStats = {
	restaurants: number;
	customers: number;
	ordersDelivered: number;
};

export type BlogPostSummary = {
	id: string;
	title: string;
	slug: string;
	excerpt: string;
	coverImageUrl: string;
	coverImageAlt: string;
	author: string;
	tags: string[];
	publishedAt: string | null;
	metaTitle: string;
	metaDescription: string;
	updatedAt?: string;
};

export type BlogFaq = { question: string; answer: string };

export type BlogPost = BlogPostSummary & { content: string; faqs?: BlogFaq[] };

export type BlogPostPage = {
	data: BlogPostSummary[];
	page: number;
	totalPages: number;
	total: number;
};

/** Shown if the API is unreachable at build/revalidate time, so the page never renders zeros. */
const FALLBACK_STATS: SiteStats = {
	restaurants: 8,
	customers: 1000,
	ordersDelivered: 500,
};

async function getJson<T>(
	path: string,
	revalidate: number,
	tags: string[],
): Promise<T | null> {
	try {
		const res = await fetch(`${API_BASE}${path}`, {
			next: { revalidate, tags },
			signal: AbortSignal.timeout(8000),
		});
		if (!res.ok) return null;
		const body = (await res.json()) as { success?: boolean } & T;
		return body.success === false ? null : body;
	} catch {
		return null;
	}
}

export async function getSiteStats(): Promise<SiteStats> {
	const body = await getJson<{ data?: Partial<SiteStats> }>(
		"/public/stats",
		300,
		["stats"],
	);
	const data = body?.data;
	if (!data) return FALLBACK_STATS;
	return {
		restaurants: Number(data.restaurants) || FALLBACK_STATS.restaurants,
		customers: Number(data.customers) || FALLBACK_STATS.customers,
		ordersDelivered:
			Number(data.ordersDelivered) || FALLBACK_STATS.ordersDelivered,
	};
}

export async function getBlogPosts(
	page = 1,
	limit = 12,
): Promise<BlogPostPage> {
	const body = await getJson<{
		data?: BlogPostSummary[];
		page?: number;
		totalPages?: number;
		total?: number;
	}>(`/public/blog?page=${page}&limit=${limit}`, 60, ["blog"]);
	return {
		data: body?.data ?? [],
		page: body?.page ?? page,
		totalPages: body?.totalPages ?? 1,
		total: body?.total ?? 0,
	};
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
	const body = await getJson<{ data?: BlogPost }>(
		`/public/blog/${encodeURIComponent(slug)}`,
		60,
		["blog", `blog:${slug}`],
	);
	return body?.data ?? null;
}

// ── Restaurants (customer-api public list) ────────────────────────────────

const CUSTOMER_API_BASE = (
	process.env.PICKFOO_CUSTOMER_API_URL || "https://api.pickfoo.in/customer/api/v1"
).replace(/\/$/, "");

export type OpeningHours = {
	day: number;
	openTime: string;
	closeTime: string;
	isClosed: boolean;
};

export type Restaurant = {
	id: string;
	name: string;
	description: string;
	types: string[];
	isPureVeg: boolean;
	street: string;
	locality: string;
	lat: number | null;
	lng: number | null;
	image: string;
	logo: string;
	rating: number;
	numReviews: number;
	isOpen: boolean;
	openingHours: OpeningHours[];
};

type RawRestaurant = {
	_id: string;
	name?: string;
	description?: string;
	restaurantTypes?: string[];
	isPureVegetarian?: boolean;
	address?: {
		street?: string;
		city?: string;
		coordinates?: { lat?: number; lng?: number };
	};
	brandLogo?: string;
	image?: string;
	status?: string;
	rating?: number;
	numReviews?: number;
	isOpen?: boolean;
	openingHours?: OpeningHours[];
};

/** Fixes the odd spelling restaurants type in, so pages read consistently. */
function cleanLocality(city: string | undefined): string {
	const c = (city ?? "").trim();
	if (!c || /^mana?n?thavady$/i.test(c.replace(/\s+/g, ""))) return "Mananthavady";
	return c.replace(/\b(\d+(?:st|nd|rd|th))\s*mail\b/i, "$1 Mile");
}

/**
 * Only GET /restaurants (the list) is used: it returns public fields. Do not
 * switch to GET /restaurants/:id here, it returns partner-only data.
 */
export async function getRestaurants(): Promise<Restaurant[]> {
	try {
		const res = await fetch(`${CUSTOMER_API_BASE}/restaurants?limit=100`, {
			next: { revalidate: 300, tags: ["restaurants"] },
			signal: AbortSignal.timeout(8000),
		});
		if (!res.ok) return [];
		const body = (await res.json()) as { data?: RawRestaurant[] };
		return (body.data ?? [])
			.filter((r) => r.status === "active" && r.name)
			.map((r) => ({
				id: r._id,
				name: r.name!.trim(),
				description: (r.description ?? "").trim(),
				types: r.restaurantTypes ?? [],
				isPureVeg: Boolean(r.isPureVegetarian),
				street: (r.address?.street ?? "").trim(),
				locality: cleanLocality(r.address?.city),
				lat: r.address?.coordinates?.lat ?? null,
				lng: r.address?.coordinates?.lng ?? null,
				image: r.image ?? "",
				logo: r.brandLogo ?? "",
				rating: Number(r.rating) || 0,
				numReviews: Number(r.numReviews) || 0,
				isOpen: Boolean(r.isOpen),
				openingHours: r.openingHours ?? [],
			}));
	} catch {
		return [];
	}
}

export type Category = {
	id: string;
	name: string;
	slug: string;
	image: string;
	/** Parent category id; empty for top-level categories. */
	parentId: string;
};

type RawCategory = {
	_id: string;
	name?: string;
	slug?: string;
	image?: string;
	parent?: string | { _id?: string } | null;
};

/**
 * Dish categories from customer-api `GET /categories` (the same list the app
 * shows). Only public fields are kept; `owner` is dropped on purpose.
 */
export async function getCategories(): Promise<Category[]> {
	try {
		const res = await fetch(`${CUSTOMER_API_BASE}/categories`, {
			next: { revalidate: 3600, tags: ["categories"] },
			signal: AbortSignal.timeout(8000),
		});
		if (!res.ok) return [];
		const body = (await res.json()) as RawCategory[] | { data?: RawCategory[] };
		const rows = Array.isArray(body) ? body : (body.data ?? []);
		return rows
			.filter((c) => c._id && c.name?.trim() && c.slug?.trim())
			.map((c) => ({
				id: c._id,
				name: c.name!.trim(),
				slug: c.slug!.trim(),
				image: c.image ?? "",
				parentId:
					typeof c.parent === "string" ? c.parent : (c.parent?._id ?? ""),
			}));
	} catch {
		return [];
	}
}
