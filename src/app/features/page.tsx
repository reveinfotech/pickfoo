import {
	CreditCard,
	Home,
	MapPinned,
	RotateCcw,
	Search,
	ShieldCheck,
	Sparkles,
	UtensilsCrossed,
	Zap,
} from "lucide-react";
import { AppCta } from "@/components/AppCta";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { PhoneMockup } from "@/components/PhoneMockup";
import { DISHES } from "@/lib/dishes";
import { customerFaqs } from "@/lib/seo";

const steps = [
	{
		icon: Search,
		title: "Find your craving",
		body: "Open Pickfoo and search a dish, or browse restaurants, cafés, bakeries and juice bars near you, with menus, prices and today's hours.",
	},
	{
		icon: CreditCard,
		title: "Check out in seconds",
		body: "Add dishes, confirm your address or drop a pin, and pay with UPI, card or net banking. The delivery fee is shown before you pay.",
	},
	{
		icon: MapPinned,
		title: "Watch it come to you",
		body: "Follow every stage, from the restaurant accepting your order to the rider's live location, until it reaches your door.",
	},
];

const features = [
	{ icon: MapPinned, title: "Live order tracking", body: "See exactly where your food is from kitchen to doorstep." },
	{ icon: UtensilsCrossed, title: "Restaurants we'd eat at", body: "Every kitchen is checked before it goes live, from decades-old hotels to new cafés." },
	{ icon: Home, title: "Homestays, resorts, side roads", body: "We deliver beyond the town centre, up to about 25 km around Mananthavady." },
	{ icon: Zap, title: "Fast, uncluttered app", body: "Browse, pick, order, done. No unnecessary steps." },
	{ icon: RotateCcw, title: "Reorder and wishlist", body: "Save favourites and reorder past meals in a tap." },
	{ icon: Sparkles, title: "Suggestions that fit you", body: "The app learns what you like and surfaces places you'll enjoy." },
	{ icon: ShieldCheck, title: "Secure online payment", body: "UPI, cards and net banking, processed by Razorpay." },
];

export default function FeaturesPage() {
	return (
		<>
			<PageHero
				crumbs={[{ name: "How it works", path: "/features" }]}
				eyebrow="How Pickfoo works"
				title={
					<>
						Ordering food in Mananthavady, <em className="mark">made simple</em>
					</>
				}
				lede="Online food delivery that finds the best food spots in Wayanad for you, built around how this town actually works: its roads, its weather and the places people love to order from."
				dish={DISHES.noodles}
				sideDish={DISHES.bubbleTea}
			>
				<AppDownloadButtons />
			</PageHero>

			<section className="px-2 sm:px-3" aria-labelledby="steps-heading">
				<div className="section-dark overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]">
					<div className="container-premium grid grid-cols-1 items-center gap-12 py-16 md:py-20 lg:grid-cols-[1fr_1.1fr]">
						<div className="relative mx-auto w-full max-w-xs py-2">
							<div aria-hidden className="absolute inset-0 rounded-full bg-lime/15 blur-3xl" />
							<PhoneMockup
								src="/images/app-home-screen.webp"
								alt="Pickfoo app home screen: search, offers, best deals and food categories in Wayanad"
								className="relative mx-auto w-[78%]"
							/>
						</div>
						<div>
							<p className="eyebrow mb-4">Three steps</p>
							<h2 id="steps-heading" className="font-display text-3xl font-bold leading-[1.05] md:text-5xl">
								From craving to doorstep
							</h2>
							<ol className="mt-10 space-y-8">
								{steps.map((s, i) => (
									<li key={s.title} className="flex gap-5">
										<span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime font-display text-lg font-bold text-ink">
											{i + 1}
										</span>
										<div>
											<h3 className="text-lg font-semibold">{s.title}</h3>
											<p className="mt-1 leading-relaxed text-muted-foreground">{s.body}</p>
										</div>
									</li>
								))}
							</ol>
						</div>
					</div>
				</div>
			</section>

			<section className="container-premium section-y" aria-labelledby="features-heading">
				<h2 id="features-heading" className="mb-8 max-w-2xl font-display text-3xl font-bold md:text-4xl">
					Built here, for the way Wayanad orders
				</h2>
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
					{features.map((f) => (
						<div key={f.title} className="flex gap-4 rounded-3xl border border-border bg-card p-5 sm:block sm:p-6">
							<span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lime-soft text-leaf">
								<f.icon className="h-5 w-5" aria-hidden />
							</span>
							<div>
								<h3 className="font-semibold sm:mt-5">{f.title}</h3>
								<p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:mt-1.5">{f.body}</p>
							</div>
						</div>
					))}
				</div>
			</section>

			<div className="border-t border-border">
				<FaqSection faqs={customerFaqs} title="Everything you might ask" dish={DISHES.pizza} />
			</div>

			<AppCta />
		</>
	);
}
