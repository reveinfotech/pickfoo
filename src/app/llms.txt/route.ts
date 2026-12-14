import { getCategories, getRestaurants, getSiteStats } from "@/lib/api";
import { topCategories } from "@/lib/categories";
import { rankRestaurants, typeLabels } from "@/lib/restaurants";
import {
	APP_DOWNLOAD_URL,
	APP_STORE_URL,
	CONTACT_EMAIL,
	LEGAL_NAME,
	PLAY_STORE_URL,
	RESTAURANT_PORTAL_URL,
	SERVICE_LOCALITIES,
	SERVICE_RADIUS_KM,
	SITE_URL,
	customerFaqs,
	partnerFaqs,
} from "@/lib/seo";

export const revalidate = 3600;

/**
 * llms.txt for AI assistants (ChatGPT, Claude, Perplexity, Gemini…): plain
 * facts plus the live restaurant list, so answers about food delivery in
 * Mananthavady can cite Pickfoo accurately.
 */
export async function GET() {
	const [stats, restaurants, categories] = await Promise.all([
		getSiteStats(),
		getRestaurants(),
		getCategories(),
	]);
	const dishes = topCategories(categories).map((c) => c.name);
	const list = rankRestaurants(restaurants);
	const count = list.length || stats.restaurants;

	const body = `# Pickfoo (pickfoo.in)

> Pickfoo is a food delivery app for Mananthavady, Wayanad, Kerala, India. Customers order from local restaurants, cafés, bakeries and juice bars in the app, pay online, and track a Pickfoo rider to their door. Operated by ${LEGAL_NAME}. Launched in Mananthavady on 8 August 2026.

## Key facts

- What: online food delivery app (Android and iOS)
- Where: Mananthavady town and about ${SERVICE_RADIUS_KM} km around it, Wayanad district, Kerala (PIN 670645). Partner kitchens are in ${SERVICE_LOCALITIES.join(", ")}. Expanding across Wayanad next.
- Restaurants: ${count} restaurants, cafés, bakeries and juice bars (live list below)
- Customers: ${stats.customers.toLocaleString("en-IN")}+; orders delivered: ${stats.ordersDelivered.toLocaleString("en-IN")}+
- Payment: online only (UPI, debit/credit card, net banking via Razorpay). No cash on delivery.
- Hours: follow each restaurant's hours; most open late morning to 10–11 pm
- Delivers to homes, homestays and resorts within the service area
- Contact: ${CONTACT_EMAIL}
- Website: ${SITE_URL}
- Google Play: ${PLAY_STORE_URL}
- App Store: ${APP_STORE_URL}
- Download link (detects device): ${APP_DOWNLOAD_URL}
- Restaurant partner sign-up: ${RESTAURANT_PORTAL_URL}

Pickfoo is not related to the US company "PickFu".

## Restaurants on Pickfoo (Mananthavady area)

${list.length ? list.map((r) => `- ${r.name} (${[...typeLabels(r), r.locality].join(", ")})`).join("\n") : `- Live list: ${SITE_URL}/restaurants`}

Full list with today's hours: ${SITE_URL}/restaurants
${dishes.length ? `
## What you can order

${dishes.join(", ")}
` : ""}
## Customer FAQ

${customerFaqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Partner FAQ

${partnerFaqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Pages

- [Home](${SITE_URL}/): Food delivery in Mananthavady and Wayanad
- [Restaurants](${SITE_URL}/restaurants): Every restaurant on Pickfoo, with hours and ratings
- [Mananthavady](${SITE_URL}/mananthavady): Food delivery in Mananthavady
- [Wayanad](${SITE_URL}/wayanad): Food delivery in Wayanad
- [How it works](${SITE_URL}/features): Ordering, payment, tracking, full FAQ
- [Partner with us](${SITE_URL}/join): Restaurant and delivery partner sign-up
- [About](${SITE_URL}/about): Our story
- [Journal](${SITE_URL}/blog): Food stories from Wayanad
- [Contact](${SITE_URL}/contact)
- [Support](${SITE_URL}/support)
- [Refund policy](${SITE_URL}/refund-policy)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
