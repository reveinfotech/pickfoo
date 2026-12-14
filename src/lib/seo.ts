import type { Metadata } from "next";

export const SITE_URL = "https://www.pickfoo.in";
export const SITE_NAME = "Pickfoo";
export const BRAND_NAME = "Pickfoo Mananthavady";
export const LEGAL_NAME = "Pickfoo Private Limited";
export const CONTACT_EMAIL = "contact@pickfoo.in";

export const APP_STORE_URL =
	"https://apps.apple.com/in/app/pickfoo/id6772687742";
export const PLAY_STORE_URL =
	"https://play.google.com/store/apps/details?id=com.pickfoo.store";
/** Delivery partner (rider) app; sign-up happens inside it. */
export const RIDER_APP_URL =
	"https://play.google.com/store/apps/details?id=com.pickfoo.partner";
export const RESTAURANT_PORTAL_URL = "https://restaurant.pickfoo.in/";
/** Smart link: detects iOS/Android and opens the matching store. Use for QR codes. */
export const APP_DOWNLOAD_URL = `${SITE_URL}/app`;

/** Default social share image (1200×630), generated from public/images/dishes. */
export const OG_IMAGE = {
	url: `${SITE_URL}/og.jpg`,
	width: 1200,
	height: 630,
	alt: "Pickfoo: food delivery in Mananthavady and Wayanad",
} as const;

export const LAUNCH_DATE = "2026-08-08";
/** Delivery reaches roughly this far around Mananthavady town. */
export const SERVICE_RADIUS_KM = 25;

export const ADDRESS = {
	streetAddress: "Mananthavady",
	addressLocality: "Mananthavady",
	addressRegion: "Kerala",
	postalCode: "670645",
	addressCountry: "IN",
} as const;

/** Mananthavady approx. centre — for LocalBusiness geo schema */
export const GEO = {
	latitude: 11.8014,
	longitude: 76.0041,
} as const;

/**
 * Localities where Pickfoo restaurant partners are based today. Keep this
 * factual: it feeds schema and AI-readable pages.
 */
export const SERVICE_LOCALITIES = [
	"Mananthavady town",
	"Thonichal",
	"Dwaraka",
	"4th Mile",
	"5th Mile",
] as const;

/**
 * Real profile URLs only. Leave empty to hide the icon in the footer.
 */
export const SOCIAL_PROFILES = {
	facebook: "https://www.facebook.com/profile.php?id=61580803826604",
	instagram: "https://www.instagram.com/pickfoo.in/",
	twitter: "",
	linkedin: "https://www.linkedin.com/company/pickfoo",
	youtube: "https://www.youtube.com/@PickfooFoodDelivery",
} as const;

export const SAME_AS = [
	...Object.values(SOCIAL_PROFILES).filter(Boolean),
	APP_STORE_URL,
	PLAY_STORE_URL,
];

export type PageSeo = {
	title: string;
	description: string;
	path: string;
};

export const pageSeo = {
	// Titles and descriptions below match what pickfoo.in already ranks with.
	// Change them with care: a rewrite can cost existing search positions.
	home: {
		title: "Pickfoo | Online Food Delivery Across Wayanad, Kerala",
		description:
			"Pickfoo brings food delivery to Wayanad, one town at a time. Order from the best restaurants around, tracked live from kitchen to your door.",
		path: "/",
	},
	restaurants: {
		title: "Best Restaurants in Mananthavady | Order Online | Pickfoo",
		description:
			"Every restaurant, café, bakery and juice bar you can order from on Pickfoo in Mananthavady, Wayanad, with today's hours, ratings and home delivery.",
		path: "/restaurants",
	},
	about: {
		title: "About Pickfoo | Homegrown Food Delivery in Wayanad",
		description:
			"Pickfoo is a food delivery platform built in Wayanad, for Wayanad. Read our story and where we're headed as we grow across the district.",
		path: "/about",
	},
	features: {
		title: "Pickfoo Features | Find the Best Food Spots in Wayanad",
		description:
			"Live tracking, verified restaurants, and doorstep delivery beyond the town centre. See how Pickfoo finds the best food spots in Wayanad for you.",
		path: "/features",
	},
	wayanad: {
		title: "Home Delivery in Wayanad | Best Restaurants | Pickfoo",
		description:
			"Home delivery in Wayanad from the best restaurants and food in the district. Discover Wayanad's flavours, delivered by Pickfoo.",
		path: "/wayanad",
	},
	join: {
		title: "Restaurant & Delivery Partner in Wayanad, Kerala | Pickfoo",
		description:
			"Become a restaurant or delivery partner with Pickfoo in Wayanad. Low commission, daily payouts, flexible hours. Apply today.",
		path: "/join",
	},
	mananthavady: {
		title: "Online Food Delivery in Mananthavady, Wayanad | Pickfoo",
		description:
			"Pickfoo offers home delivery in Mananthavady from the best restaurants in town. Browse, order, and track it all in one app.",
		path: "/mananthavady",
	},
	blog: {
		title: "Our Journal | Food Stories & Restaurants in Wayanad",
		description:
			"Stories on the best food spots in Wayanad, what's famous to eat, and the restaurants behind it all, from the Pickfoo journal.",
		path: "/blog",
	},
	contact: {
		title: "Contact Pickfoo | Food Delivery Platform in Wayanad",
		description:
			"Get in touch with Pickfoo, Wayanad's food delivery platform. Reach us for order support, restaurant partnerships, or general questions.",
		path: "/contact",
	},
	app: {
		title: "Download Pickfoo | Online Food Delivery in Wayanad",
		description:
			"Get online food delivery in Mananthavady and Wayanad, right from your phone. Browse restaurants, track your order live, and pay online. Download Pickfoo today.",
		path: "/app",
	},
} as const satisfies Record<string, PageSeo>;

export function buildPageMetadata({
	title,
	description,
	path,
}: PageSeo): Metadata {
	const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
	return {
		// Absolute so the root title template does not double-suffix the brand
		title: { absolute: title },
		description,
		alternates: { canonical: url },
		openGraph: {
			title,
			description,
			url,
			siteName: BRAND_NAME,
			locale: "en_IN",
			type: "website",
			images: [OG_IMAGE],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [OG_IMAGE.url],
		},
	};
}

export function absoluteUrl(path: string): string {
	if (path.startsWith("http")) return path;
	return path === "/" ? SITE_URL : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const ORG_ID = `${SITE_URL}/#organization`;
const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#app`;

const serviceArea = [
	{
		"@type": "GeoCircle",
		geoMidpoint: {
			"@type": "GeoCoordinates",
			latitude: GEO.latitude,
			longitude: GEO.longitude,
		},
		geoRadius: SERVICE_RADIUS_KM * 1000,
	},
	{ "@type": "City", name: "Mananthavady" },
	{ "@type": "AdministrativeArea", name: "Wayanad, Kerala" },
];

export const organizationSchema = {
	"@context": "https://schema.org",
	"@type": "Organization",
	"@id": ORG_ID,
	name: LEGAL_NAME,
	alternateName: [SITE_NAME, BRAND_NAME, "Pickfoo Wayanad"],
	url: SITE_URL,
	logo: `${SITE_URL}/logo.png`,
	image: OG_IMAGE.url,
	email: CONTACT_EMAIL,
	description:
		"Pickfoo is a food delivery app from Mananthavady, Wayanad, Kerala. It connects local restaurants with customers and delivers with its own riders.",
	address: { "@type": "PostalAddress", ...ADDRESS },
	areaServed: serviceArea,
	knowsAbout: [
		"Food delivery in Mananthavady",
		"Food delivery in Wayanad",
		"Restaurants in Mananthavady",
		"Kerala food",
	],
	contactPoint: {
		"@type": "ContactPoint",
		email: CONTACT_EMAIL,
		contactType: "customer service",
		areaServed: "IN",
		availableLanguage: ["English", "Malayalam"],
	},
	...(SAME_AS.length > 0 ? { sameAs: SAME_AS } : {}),
};

export const localBusinessSchema = {
	"@context": "https://schema.org",
	"@type": "LocalBusiness",
	"@id": BUSINESS_ID,
	name: BRAND_NAME,
	alternateName: [SITE_NAME, "Pickfoo Wayanad", LEGAL_NAME],
	description:
		"Online food delivery in Mananthavady, Wayanad. Order from local restaurants, cafés, bakeries and juice bars in the Pickfoo app, with live tracking and delivery up to 25 km around town.",
	url: SITE_URL,
	logo: `${SITE_URL}/logo.png`,
	image: OG_IMAGE.url,
	email: CONTACT_EMAIL,
	parentOrganization: { "@id": ORG_ID },
	address: { "@type": "PostalAddress", ...ADDRESS },
	geo: {
		"@type": "GeoCoordinates",
		latitude: GEO.latitude,
		longitude: GEO.longitude,
	},
	areaServed: serviceArea,
	priceRange: "₹",
	currenciesAccepted: "INR",
	paymentAccepted: "UPI, Credit Card, Debit Card, Net Banking",
	...(SAME_AS.length > 0 ? { sameAs: SAME_AS } : {}),
};

export const websiteSchema = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: BRAND_NAME,
	alternateName: [SITE_NAME, "Pickfoo Wayanad"],
	url: SITE_URL,
	publisher: { "@id": ORG_ID },
	inLanguage: "en-IN",
};

export const mobileAppSchema = {
	"@context": "https://schema.org",
	"@type": "MobileApplication",
	"@id": APP_ID,
	name: "Pickfoo",
	description:
		"Order food from restaurants in Mananthavady and Wayanad, pay online and track your delivery live.",
	operatingSystem: "Android, iOS",
	applicationCategory: "LifestyleApplication",
	installUrl: [PLAY_STORE_URL, APP_STORE_URL],
	downloadUrl: APP_DOWNLOAD_URL,
	image: `${SITE_URL}/logo.png`,
	offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
	publisher: { "@id": ORG_ID },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{ name: "Home", path: "/" }, ...items].map(
			(item, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: item.name,
				item: absoluteUrl(item.path),
			}),
		),
	};
}

export function faqPageSchema(
	faqs: readonly { question: string; answer: string }[],
) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((faq) => ({
			"@type": "Question",
			name: faq.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: faq.answer,
			},
		})),
	};
}

/**
 * Customer FAQs. Each answer leads with the direct answer in its first
 * sentence so search snippets and AI assistants can quote it as-is.
 */
export const customerFaqs = [
	{
		question: "What is Pickfoo?",
		answer:
			"Pickfoo is a food delivery app from Mananthavady, Wayanad, Kerala. You order from local restaurants, cafés, bakeries and juice bars in the app, pay online, and a Pickfoo rider brings it to your door while you track the order live. It launched in Mananthavady on 8 August 2026.",
	},
	{
		question: "How do I order food online in Mananthavady?",
		answer:
			"Download the Pickfoo app from Google Play or the App Store, set your delivery location, pick a restaurant and dishes, and pay online. You can follow your order from the kitchen to your door in the app.",
	},
	{
		question: "Where does Pickfoo deliver?",
		answer:
			"Pickfoo delivers across Mananthavady town and up to about 25 km around it, including areas like Thonichal, Dwaraka, 4th Mile and 5th Mile. The app confirms whether your exact address is covered before you order. We're expanding across Wayanad next.",
	},
	{
		question: "Which restaurants are on Pickfoo?",
		answer:
			"Around 30 of the best restaurants in Mananthavady and Wayanad are on Pickfoo, from biryani and Kerala meals to shawarma, al faham, bakeries, cafés and juice bars. The full live list, with hours, is on pickfoo.in/restaurants and in the app.",
	},
	{
		question: "Do you deliver to homestays and resorts?",
		answer:
			"Yes. Pickfoo delivers to homestays, resorts and houses off the main road within our delivery area, not just the town centre. Drop a pin at your exact location in the app so the rider can find you.",
	},
	{
		question: "How do I pay on Pickfoo?",
		answer:
			"Payment is online, through UPI, debit or credit card, or net banking, processed securely by Razorpay. Cash on delivery is not available at the moment.",
	},
	{
		question: "Is there a delivery fee?",
		answer:
			"Delivery fees depend on the restaurant and how far you are from it. You see the exact fee before you place the order, so there are no surprises at checkout.",
	},
	{
		question: "Is Pickfoo available only in Mananthavady?",
		answer:
			"For now, yes: Pickfoo launched in Mananthavady and delivers up to about 25 km around it. The plan is to expand across Wayanad, then to other districts in Kerala, one place at a time.",
	},
	{
		question: "How do I track my order?",
		answer:
			"Open the order in the Pickfoo app. It shows each stage, from the restaurant accepting it to the rider's live location on the way to you.",
	},
	{
		question: "What if something goes wrong with my order?",
		answer:
			"Contact us from the order screen in the app, or email contact@pickfoo.in. For a wrong, missing or damaged item we'll sort it out, including refunds where they apply under our refund policy.",
	},
	{
		question: "Is Pickfoo available 24 hours?",
		answer:
			"No. Ordering hours follow each restaurant's own opening hours. Most are open from late morning until 10 or 11 pm; the app and pickfoo.in/restaurants show which ones are open right now.",
	},
	{
		question: "How do I become a Pickfoo delivery partner?",
		answer:
			"Download the Pickfoo Partner app from Google Play and sign up with your driving licence, vehicle RC and Aadhaar. You choose your own hours, get paid daily, and ride in the places you already know. Details are at pickfoo.in/join.",
	},
	{
		question: "How do I get my restaurant on Pickfoo?",
		answer:
			"If you run a restaurant in Mananthavady or Wayanad, register on the Pickfoo restaurant portal or apply at pickfoo.in/join. Most restaurants go live within 24 hours of document verification.",
	},
] as const;

export const partnerFaqs = [
	{
		question: "What documents do I need to become a Pickfoo partner in Wayanad?",
		answer:
			"Restaurants need an FSSAI licence, PAN, and GST registration if applicable. Delivery partners need a driving licence, vehicle RC, and Aadhaar.",
	},
	{
		question: "When do Pickfoo partners get paid?",
		answer:
			"Every day, straight to your registered bank account, for both restaurant and delivery partners.",
	},
	{
		question: "How long does it take a restaurant to go live on Pickfoo?",
		answer:
			"Most restaurant partners in Mananthavady are live within 24 hours of document verification.",
	},
	{
		question: "Where does Pickfoo operate?",
		answer:
			"Pickfoo launched in Mananthavady, Wayanad, with delivery reaching roughly 25 km around town. We're expanding across Wayanad from here, so this is a good time to come on board early.",
	},
] as const;

/** All indexable paths for sitemap */
export const INDEXABLE_PATHS = [
	"/",
	"/restaurants",
	"/mananthavady",
	"/wayanad",
	"/features",
	"/join",
	"/about",
	"/blog",
	"/contact",
	"/app",
	"/support",
	"/privacy",
	"/terms",
	"/cookie-policy",
	"/refund-policy",
	"/delete-account",
] as const;
