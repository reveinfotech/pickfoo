import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppCta } from "@/components/AppCta";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { DishImage } from "@/components/DishImage";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { DISHES, type Dish } from "@/lib/dishes";
import { SERVICE_RADIUS_KM } from "@/lib/seo";

const localFaqs = [
	{
		question: "What is Wayanad famous for when it comes to food?",
		answer:
			"Wayanad's food comes from what grows in its hills: pepper, cardamom, coffee and tea from the estates, plus home-style Kerala cooking and Malabar favourites like biryani, al faham and porotta with beef or chicken curry.",
	},
	{
		question: "Where can I get Wayanad special food delivered?",
		answer:
			"On Pickfoo. The app connects you to restaurants serving the food Wayanad is known for, from Kerala meals to biryani, grills and fresh juices, starting in Mananthavady. See the full list at pickfoo.in/restaurants.",
	},
	{
		question: "Does Pickfoo offer home delivery in Wayanad?",
		answer: `Yes. Pickfoo offers home delivery across Mananthavady and up to about ${SERVICE_RADIUS_KM} km around it, including homestays and resorts, and is expanding across Wayanad over time.`,
	},
	{
		question: "What are the best food spots in Wayanad?",
		answer:
			"The best food spots in Wayanad are usually found by word of mouth. Pickfoo gathers the ones locals actually rate into one app, with ratings and today's opening hours, starting with Mananthavady.",
	},
	{
		question: "Which are the best restaurants in Wayanad on Pickfoo?",
		answer:
			"Pickfoo's restaurants are centred on Mananthavady and nearby areas such as Thonichal, Dwaraka, 4th Mile and 5th Mile. The full, up-to-date list with ratings is at pickfoo.in/restaurants and in the app.",
	},
	{
		question: "Is online food delivery available across all of Wayanad?",
		answer: `Not yet across the whole district. Pickfoo launched in Mananthavady and covers about ${SERVICE_RADIUS_KM} km around it. Wider Wayanad coverage is the next stage of our growth.`,
	},
];

const chapters: {
	eyebrow: string;
	title: string;
	body: string[];
	dish: Dish;
	side: Dish;
	tint: string;
}[] = [
	{
		eyebrow: "The food",
		title: "A district that cooks differently",
		body: [
			"Ask anyone who grew up here: food in Wayanad tastes the way it does because of what grows around it. Estate-grown pepper and cardamom, hill produce, and recipes passed down rather than looked up.",
			"That is what Wayanad is famous for: Kerala meals, Malabar biryani, al faham and estate tea and coffee. Restaurants in Wayanad cook with what's actually available here, and Pickfoo's job is to make it easy to reach the ones doing it well.",
		],
		dish: DISHES.chilliPrawns,
		side: DISHES.juices,
		tint: "bg-lime-soft",
	},
	{
		eyebrow: "Where to eat",
		title: "Where to actually eat well in Wayanad",
		body: [
			"'Where's good to eat around here?' usually gets answered by a person: a cousin, a neighbour, someone who's tried the place. Pickfoo gathers the best food spots in Wayanad, the ones locals actually rate, into one list.",
			"We're starting in Mananthavady, where we know the restaurants and the streets well enough to get it right, before spreading further out.",
		],
		dish: DISHES.pizza,
		side: DISHES.bubbleTea,
		tint: "bg-secondary",
	},
	{
		eyebrow: "Delivery",
		title: "Home delivery in Wayanad, done properly",
		body: [
			"Wayanad's food has always been worth seeking out; getting it delivered was the hard part. Online food delivery in Wayanad with Pickfoo means real restaurant listings, tracking you can see, and no more memorising ten phone numbers.",
			`Right now that means delivery across Mananthavady and about ${SERVICE_RADIUS_KM} km around it. As more restaurants and riders join, the range keeps growing.`,
		],
		dish: DISHES.mandi,
		side: DISHES.fries,
		tint: "bg-lime-soft",
	},
];

export default function WayanadPage() {
	return (
		<>
			<PageHero
				crumbs={[{ name: "Wayanad", path: "/wayanad" }]}
				eyebrow="Wayanad, Kerala"
				title={
					<>
						Online food delivery in <em className="mark">Wayanad</em>
					</>
				}
				lede="Home delivery in Wayanad from the best restaurants in the district. Wayanad isn't only known for its hills: it has a food culture shaped by this land for generations, and Pickfoo brings it to your door, beginning with Mananthavady."
				dish={DISHES.meals}
				sideDish={DISHES.mojito}
			>
				<AppDownloadButtons />
			</PageHero>

			<div className="container-premium space-y-6 pb-8">
				{chapters.map((c, i) => (
					<section
						key={c.title}
						className="grid grid-cols-1 items-center gap-8 rounded-[2rem] border border-border bg-card p-6 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12"
					>
						<div className={i % 2 ? "lg:order-2" : ""}>
							<p className="eyebrow mb-4">{c.eyebrow}</p>
							<h2 className="font-display text-3xl font-bold leading-[1.05] md:text-4xl">{c.title}</h2>
							<div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
								{c.body.map((p) => (
									<p key={p.slice(0, 24)}>{p}</p>
								))}
							</div>
							{i === chapters.length - 1 ? (
								<Link href="/mananthavady" className="group mt-6 inline-flex items-center gap-2 font-semibold text-leaf">
									Food delivery in Mananthavady
									<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
								</Link>
							) : null}
						</div>
						<div aria-hidden className={`relative mx-auto aspect-[4/3] w-full max-w-md rounded-[1.5rem] ${c.tint}`}>
							<DishImage dish={c.dish} alt="" sizes="380px" className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2" />
							<DishImage dish={c.side} alt="" sizes="110px" className="absolute right-[4%] bottom-[4%] w-[26%] animate-float-slow" />
						</div>
					</section>
				))}
			</div>

			<FaqSection faqs={localFaqs} title="Food delivery in Wayanad, answered" dish={DISHES.noodles} />

			<AppCta />
		</>
	);
}
