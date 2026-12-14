import type { Metadata } from "next";
import Link from "next/link";
import { AppCta } from "@/components/AppCta";
import { FaqSection } from "@/components/FaqSection";
import { DISHES } from "@/lib/dishes";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RestaurantCard } from "@/components/RestaurantCard";
import { getCategories, getRestaurants } from "@/lib/api";
import { categoryAppLink, topCategories } from "@/lib/categories";
import {
	rankRestaurants,
	restaurantAppLink,
	restaurantListSchema,
} from "@/lib/restaurants";
import { SERVICE_RADIUS_KM, buildPageMetadata, pageSeo } from "@/lib/seo";
import { RestaurantFilter, type FilterOption } from "./RestaurantFilter";

export const metadata: Metadata = buildPageMetadata(pageSeo.restaurants);

export const revalidate = 300;

export default async function RestaurantsPage() {
	const [rawRestaurants, categories] = await Promise.all([
		getRestaurants(),
		getCategories(),
	]);
	const restaurants = rankRestaurants(rawRestaurants);
	const dishCategories = topCategories(categories);
	const count = (pred: (t: string[], veg: boolean) => boolean) =>
		restaurants.filter((r) => pred(r.types, r.isPureVeg)).length;

	const options: FilterOption[] = [
		{ key: "all", label: "All", count: restaurants.length },
		{ key: "open", label: "Open now", count: restaurants.filter((r) => r.isOpen).length },
		{ key: "restaurant", label: "Restaurants", count: count((t) => t.includes("restaurant")) },
		{ key: "cafe", label: "Cafés", count: count((t) => t.includes("cafe")) },
		{ key: "coolbar", label: "Juices & shakes", count: count((t) => t.includes("coolbar")) },
		{ key: "bakery", label: "Bakeries", count: count((t) => t.includes("bakery")) },
		{ key: "veg", label: "Pure veg", count: count((_, veg) => veg) },
	].filter((o) => o.key === "all" || o.count > 0);

	const faqs = [
		{
			question: "How many restaurants in Mananthavady deliver through Pickfoo?",
			answer: `${restaurants.length} restaurants, cafés, bakeries and juice bars in and around Mananthavady are on Pickfoo right now, and new ones join regularly. This page lists all of them and updates every few minutes.`,
		},
		{
			question: "How do I order from a restaurant on this list?",
			answer:
				"Tap the restaurant. If you have the Pickfoo app it opens straight to that restaurant's menu; if not, you're taken to Google Play or the App Store to install it first.",
		},
		{
			question: "Which restaurants are open right now?",
			answer:
				"Each card shows 'Open now' or 'Closed' along with today's hours. Use the 'Open now' filter above to see only the kitchens taking orders at the moment.",
		},
		{
			question: "Can I order from restaurants outside Mananthavady town?",
			answer: `Yes, within our delivery area. Pickfoo delivers up to about ${SERVICE_RADIUS_KM} km around Mananthavady, and partner kitchens are also based in Thonichal, Dwaraka, 4th Mile and 5th Mile. The app confirms coverage for your address.`,
		},
	];

	return (
		<>
			{restaurants.length ? (
				<JsonLd
					data={restaurantListSchema(
						restaurants,
						"Restaurants in Mananthavady on Pickfoo",
					)}
				/>
			) : null}

			<PageHero
				crumbs={[{ name: "Restaurants", path: "/restaurants" }]}
				eyebrow="Order online in Mananthavady"
				title={
					<>
						Restaurants in Mananthavady,{" "}
						<em className="mark">delivering now</em>
					</>
				}
				lede={`Every kitchen you can order from on Pickfoo: ${restaurants.length || "local"} restaurants, cafés, bakeries and juice bars across Mananthavady and nearby. Tap one to open its menu in the app.`}
			/>

			<section className="container-premium pb-8" aria-label="Restaurant list">
				{restaurants.length ? (
					<RestaurantFilter options={options}>
						<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
							{restaurants.map((r, i) => (
								<li
									key={r.id}
									data-item
									data-open={String(r.isOpen)}
									data-types={[...r.types, r.isPureVeg ? "veg" : ""].join(" ").trim()}
								>
									<RestaurantCard restaurant={r} priority={i < 4} compactOnMobile className="h-full" />
								</li>
							))}
						</ul>
					</RestaurantFilter>
				) : (
					<div className="rounded-3xl border border-border p-12 text-center">
						<p className="font-display text-2xl">The full list lives in the app.</p>
						<p className="mt-3 text-muted-foreground">
							We couldn&apos;t load restaurants just now.{" "}
							<Link href="/app" className="text-leaf underline underline-offset-4">
								Open Pickfoo
							</Link>{" "}
							to see who&apos;s delivering.
						</p>
					</div>
				)}
			</section>

			{dishCategories.length ? (
				<section className="container-premium pt-16" aria-labelledby="categories-heading">
					<h2 id="categories-heading" className="font-display text-3xl">
						Browse by dish
					</h2>
					<p className="mt-2 text-sm text-muted-foreground">
						Tap a dish to see every restaurant serving it in the Pickfoo app.
					</p>
					<ul className="mt-6 flex flex-wrap gap-2">
						{dishCategories.map((c) => (
							<li key={c.id}>
								<a
									href={categoryAppLink(c)}
									className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-leaf hover:text-leaf"
								>
									{c.name}
								</a>
							</li>
						))}
					</ul>
				</section>
			) : null}

			{restaurants.length ? (
				<section className="container-premium py-16 md:py-20" aria-labelledby="az-heading">
					<div className="rounded-3xl border border-border p-8 md:p-12">
						<h2 id="az-heading" className="font-display text-3xl">
							All restaurants on Pickfoo, A to Z
						</h2>
						<ul className="mt-8 columns-1 gap-10 text-sm sm:columns-2 lg:columns-4">
							{[...restaurants]
								.sort((a, b) => a.name.localeCompare(b.name))
								.map((r) => (
									<li key={r.id} className="break-inside-avoid py-1.5">
										<a href={restaurantAppLink(r)} className="hover:text-leaf">
											{r.name}
										</a>
										<span className="text-muted-foreground"> · {r.locality}</span>
									</li>
								))}
						</ul>
					</div>
				</section>
			) : null}

			<div className="border-t border-border">
				<FaqSection faqs={faqs} title="Ordering from Mananthavady restaurants" dish={DISHES.dosa} />
			</div>

			<AppCta title="Found something you like?" />
		</>
	);
}
