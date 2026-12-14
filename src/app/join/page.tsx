import { DishImage } from "@/components/DishImage";
import { PEOPLE } from "@/lib/dishes";
import { ArrowUpRight, Check } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { RESTAURANT_PORTAL_URL, RIDER_APP_URL, partnerFaqs } from "@/lib/seo";

const tracks = [
	{
		id: "restaurants",
		eyebrow: "For restaurants",
		title: "Restaurant partner",
		body: "Reach more customers across Wayanad without building and managing your own delivery team. Pickfoo handles the logistics so you can stay focused on the kitchen.",
		perks: [
			"Low commission rates",
			"Free marketing and exposure in the app",
			"Daily payouts to your bank account",
			"Dedicated merchant support",
			"Live within about 24 hours of verification",
		],
		cta: "Register your restaurant",
		href: RESTAURANT_PORTAL_URL,
		image: PEOPLE.chef,
		imageClass: "bottom-0 h-[96%]",
		tint: "bg-lime-soft",
	},
	{
		id: "riders",
		eyebrow: "For riders",
		title: "Delivery partner",
		body: "Set your own hours and earn on your own terms. If you know Wayanad's roads and don't mind the hills, this is built for you.",
		perks: [
			"Flexible working hours",
			"Delivery bonuses",
			"Daily earnings, paid every day",
			"Work in the places you already know",
		],
		cta: "Get the rider app",
		href: RIDER_APP_URL,
		image: PEOPLE.rider,
		imageClass: "bottom-[4%] h-[92%]",
		tint: "bg-secondary",
	},
];

export default function JoinPage() {
	return (
		<>
			<PageHero
				crumbs={[{ name: "Partner with us", path: "/join" }]}
				eyebrow="Partner with Pickfoo"
				title={
					<>
						Grow with <em className="mark">Pickfoo</em> in Wayanad
					</>
				}
				lede="Whether you run a restaurant in Wayanad or know these roads better than anyone, there's a place for you on Pickfoo."
			/>

			<div className="container-premium grid grid-cols-1 gap-5 pb-4 lg:grid-cols-2">
				{tracks.map((t) => (
					<section
						key={t.id}
						id={t.id}
						className="flex scroll-mt-24 flex-col overflow-hidden rounded-[2rem] border border-border bg-card"
						aria-labelledby={`${t.id}-heading`}
					>
						<div aria-hidden className={`relative m-2 aspect-[16/8] overflow-hidden rounded-[1.5rem] ${t.tint}`}>
							<DishImage
								dish={t.image}
								alt=""
								sizes="(max-width: 1024px) 60vw, 320px"
								className={`absolute left-1/2 w-auto -translate-x-1/2 ${t.imageClass}`}
							/>
						</div>
						<div className="flex flex-1 flex-col p-6 md:p-10">
							<p className="eyebrow mb-4">{t.eyebrow}</p>
							<h2 id={`${t.id}-heading`} className="font-display text-3xl font-bold md:text-4xl">
								{t.title}
							</h2>
							<p className="mt-3 leading-relaxed text-muted-foreground">{t.body}</p>
							<ul className="mt-6 space-y-2.5">
								{t.perks.map((perk) => (
									<li key={perk} className="flex items-start gap-3">
										<Check className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-lime-soft p-0.5 text-leaf" aria-hidden />
										<span>{perk}</span>
									</li>
								))}
							</ul>
							<a
								href={t.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group mt-8 inline-flex items-center justify-center gap-2 self-start rounded-full bg-ink px-7 py-3.5 font-semibold text-cream transition hover:bg-ink-2"
							>
								{t.cta}
								<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
							</a>
						</div>
					</section>
				))}
			</div>

			<FaqSection faqs={partnerFaqs} title="Partner questions" eyebrow="Partner FAQ" />
		</>
	);
}
