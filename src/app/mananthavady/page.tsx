import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircleOff, Navigation, Wallet } from "lucide-react";
import { AppCta } from "@/components/AppCta";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { DishImage } from "@/components/DishImage";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { RestaurantCard } from "@/components/RestaurantCard";
import { getRestaurants } from "@/lib/api";
import { DISHES } from "@/lib/dishes";
import { rankRestaurants } from "@/lib/restaurants";
import {
	SERVICE_LOCALITIES,
	SERVICE_RADIUS_KM,
	buildPageMetadata,
	pageSeo,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(pageSeo.mananthavady);

export const revalidate = 300;

const localFaqs = [
	{
		question: "Does Pickfoo deliver food in Mananthavady?",
		answer:
			"Yes. Pickfoo delivers food in Mananthavady from local restaurants, cafés, bakeries and juice bars. Mananthavady is where Pickfoo started in August 2026, and it's our main service area.",
	},
	{
		question: "Which areas of Mananthavady does Pickfoo cover?",
		answer: `Mananthavady town and up to about ${SERVICE_RADIUS_KM} km around it, with partner kitchens in ${SERVICE_LOCALITIES.join(", ")}. The app confirms coverage for your exact address before you order.`,
	},
	{
		question: "What are the best restaurants in Mananthavady available on Pickfoo?",
		answer:
			"Customer favourites change week to week. The restaurants shown on this page are ranked by customer ratings and whether they're open right now, and the full list is at pickfoo.in/restaurants.",
	},
	{
		question: "Where can I find good food spots in Mananthavady?",
		answer:
			"In the Pickfoo app. It brings the food spots in Mananthavady together in one place, from family-run hotels to new cafés, bakeries and juice bars, so you don't need to know every restaurant's number to order from it.",
	},
	{
		question: "Why order through Pickfoo instead of calling a restaurant directly?",
		answer:
			"One app shows you many restaurants at once with menus and prices, lets you pay online, and tracks your order as it moves, so you're not stuck on one restaurant's phone line or a WhatsApp chat.",
	},
	{
		question: "Does Pickfoo deliver outside Mananthavady?",
		answer: `Our range already reaches about ${SERVICE_RADIUS_KM} km beyond the town itself. From here we're expanding further across Wayanad.`,
	},
];

const reasons = [
	{
		icon: MessageCircleOff,
		title: "No more calls or WhatsApp orders",
		body: "See menus and prices from many kitchens in one place instead of messaging each one.",
	},
	{
		icon: Navigation,
		title: "Know exactly when it arrives",
		body: "Live tracking from the restaurant to your gate. No calling the rider to ask.",
	},
	{
		icon: Wallet,
		title: "Pay online, fees upfront",
		body: "UPI, cards or net banking. The delivery fee is shown before you pay.",
	},
];

export default async function MananthavadyPage() {
	const restaurants = rankRestaurants(await getRestaurants());
	const top = restaurants.slice(0, 4);

	return (
		<>
			<PageHero
				crumbs={[{ name: "Mananthavady", path: "/mananthavady" }]}
				eyebrow="Mananthavady, Wayanad · 670645"
				title={
					<>
						Online food delivery in <em className="mark">Mananthavady</em>
					</>
				}
				lede="Home delivery in Mananthavady from the best restaurants in town. Order from more than one restaurant, pay online and watch your rider on the map, all in Pickfoo, Mananthavady's own food delivery app."
				dish={DISHES.mandi}
				sideDish={DISHES.juices}
			>
				<AppDownloadButtons />
			</PageHero>

			{top.length ? (
				<section className="container-premium pb-16 md:pb-20" aria-labelledby="top-heading">
					<div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
						<h2 id="top-heading" className="font-display text-3xl font-bold md:text-4xl">
							Best restaurants in Mananthavady on Pickfoo
						</h2>
						<Link
							href="/restaurants"
							className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:border-foreground/40 md:self-auto"
						>
							All {restaurants.length} restaurants
							<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
						</Link>
					</div>
					<div className="-mx-5 sm:mx-0">
						<div className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
							{top.map((r) => (
								<RestaurantCard
									key={r.id}
									restaurant={r}
									className="w-[78%] shrink-0 snap-start sm:w-auto"
								/>
							))}
						</div>
					</div>
				</section>
			) : null}

			<section className="container-premium" aria-labelledby="why-heading">
				<div className="grid grid-cols-1 gap-10 rounded-[2rem] bg-secondary p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-14">
					<div>
						<p className="eyebrow mb-4 bg-white">Why it&apos;s different</p>
						<h2 id="why-heading" className="font-display text-3xl font-bold leading-[1.05] md:text-4xl">
							Beyond phone calls and WhatsApp orders
						</h2>
						<p className="mt-4 leading-relaxed text-muted-foreground">
							Mananthavady didn&apos;t have a dedicated food delivery platform
							before Pickfoo. Restaurants relied on phone calls, WhatsApp and
							word of mouth. Now family-run hotels, new cafés, bakeries and juice
							bars are in one app, and the list grows as more kitchens join.
							Whether it&apos;s a quick weekday order or the best food in
							Mananthavady for a weekend craving, you don&apos;t need to know who
							delivers where.
						</p>
						<ul className="mt-8 space-y-5">
							{reasons.map((r) => (
								<li key={r.title} className="flex gap-4">
									<span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card text-leaf">
										<r.icon className="h-5 w-5" aria-hidden />
									</span>
									<div>
										<h3 className="font-semibold">{r.title}</h3>
										<p className="mt-0.5 text-sm text-muted-foreground">{r.body}</p>
									</div>
								</li>
							))}
						</ul>
					</div>
					<div aria-hidden className="relative mx-auto aspect-square w-full max-w-sm">
						<div className="absolute inset-[10%] rounded-full bg-card" />
						<DishImage dish={DISHES.dosa} alt="" sizes="340px" className="absolute left-1/2 top-[40%] w-[88%] -translate-x-1/2 -translate-y-1/2" />
						<DishImage dish={DISHES.bubbleTea} alt="" sizes="130px" className="absolute bottom-[4%] left-[6%] w-[30%] animate-float-slow" />
						<DishImage dish={DISHES.samosa} alt="" sizes="160px" className="absolute right-[2%] bottom-[8%] w-[36%]" />
					</div>
				</div>
			</section>

			<section className="container-premium section-y" aria-labelledby="areas-heading">
				<div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
					<div className="flex items-center gap-4">
						<span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime-soft text-leaf">
							<MapPin className="h-6 w-6" aria-hidden />
						</span>
						<div>
							<h2 id="areas-heading" className="font-display text-2xl font-bold">
								Where we deliver
							</h2>
							<p className="text-sm text-muted-foreground">
								Homes, homestays and resorts. The app checks your exact address.
							</p>
						</div>
					</div>
					<ul className="flex flex-wrap gap-2">
						{SERVICE_LOCALITIES.map((l) => (
							<li key={l} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">
								{l}
							</li>
						))}
						<li className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream">
							+ up to {SERVICE_RADIUS_KM} km around town
						</li>
					</ul>
				</div>
			</section>

			<div className="border-t border-border">
				<FaqSection faqs={localFaqs} title="Food delivery in Mananthavady, answered" dish={DISHES.chilliPrawns} />
			</div>

			<AppCta />
		</>
	);
}
