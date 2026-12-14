import type { Metadata } from "next";
import { AppCta } from "@/components/AppCta";
import { DishImage } from "@/components/DishImage";
import { PageHero } from "@/components/PageHero";
import { DISHES } from "@/lib/dishes";
import { buildPageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(pageSeo.about);

const milestones = [
	{ date: "Dec 2025", text: "A group of friends from Mananthavady start building Pickfoo." },
	{ date: "8 Aug 2026", text: "Pickfoo launches in Mananthavady, the town's first delivery app." },
	{ date: "Today", text: "Around 30 local kitchens and deliveries up to 25 km around town." },
	{ date: "Next", text: "The rest of Wayanad, then Kerala, one place at a time." },
];

const chapters = [
	{
		title: "Our story",
		body: "The idea came together in December 2025, not as a big-city business plan, but as friends looking at a real gap in our own town. We spent the months that followed building and testing what online food delivery in Mananthavady should actually look like: something built around how this town runs, not a copy of what works elsewhere. On 8 August 2026, Pickfoo launched here first.",
	},
	{
		title: "Made by people from here",
		body: "Pickfoo is run by a small team of friends, several of us from Mananthavady itself, so the decisions behind this app aren't made from a distance. We eat at the restaurants we deliver from, we know the roads our riders take every day, and when something isn't working we're close enough to notice it and fix it.",
	},
	{
		title: "Why it matters",
		body: "Online food delivery is still new territory in towns like ours, and that gap is the whole reason Pickfoo exists. Rather than wait for someone else to notice this town, we built the convenience ourselves, with people who already know the restaurants, the roads, and what matters to the person placing the order.",
	},
	{
		title: "Where we're headed",
		body: "Mananthavady is the start, and we're not rushing past it. The plan is to grow across Wayanad first, then the rest of Kerala, then further, one region at a time, the same way we started: by understanding a place properly before we show up in it.",
	},
];

export default function AboutPage() {
	return (
		<>
			<PageHero
				crumbs={[{ name: "About", path: "/about" }]}
				eyebrow="About Pickfoo"
				title={
					<>
						From <em className="mark">Mananthavady</em>, for everyone
					</>
				}
				lede="Pickfoo is homegrown food delivery in Wayanad. Mananthavady never had a food delivery app built for it, so a group of friends from here built one."
				dish={DISHES.vada}
				sideDish={DISHES.juices}
			/>

			<section className="container-premium pb-16 md:pb-20" aria-label="Milestones">
				<ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{milestones.map((m, i) => (
						<li
							key={m.date}
							className={`rounded-3xl p-6 ${i === 1 ? "bg-lime text-ink" : "border border-border bg-card"}`}
						>
							<p className="font-display text-2xl font-bold">{m.date}</p>
							<p className={`mt-2 text-sm leading-relaxed ${i === 1 ? "text-ink/75" : "text-muted-foreground"}`}>
								{m.text}
							</p>
						</li>
					))}
				</ol>
			</section>

			<section className="container-premium">
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{chapters.map((c) => (
						<div key={c.title} className="rounded-3xl border border-border bg-card p-6 sm:p-8">
							<h2 className="font-display text-2xl font-bold">{c.title}</h2>
							<p className="mt-3 leading-relaxed text-muted-foreground">{c.body}</p>
						</div>
					))}
				</div>
			</section>

			<section className="px-2 pt-16 sm:px-3 md:pt-20" aria-label="Mission and vision">
				<div className="section-dark overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]">
					<div className="container-premium grid grid-cols-1 items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.3fr_1fr]">
						<div className="space-y-10">
							<div>
								<p className="eyebrow mb-4">Our mission</p>
								<p className="font-display text-2xl font-semibold leading-snug md:text-3xl">
									A delivery service that understands our town: the streets, the
									people, and the food they actually eat.
								</p>
							</div>
							<div>
								<p className="eyebrow mb-4">Our vision</p>
								<p className="font-display text-2xl font-semibold leading-snug md:text-3xl">
									From Mananthavady to every corner of Wayanad, then Kerala and
									beyond, keeping the local warmth that makes Pickfoo, Pickfoo.
								</p>
							</div>
						</div>
						<div aria-hidden className="relative mx-auto aspect-square w-full max-w-sm">
							<div className="absolute inset-[12%] rounded-full bg-lime" />
							<DishImage dish={DISHES.roastChicken} alt="" sizes="340px" className="absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2" />
						</div>
					</div>
				</div>
			</section>

			<AppCta />
		</>
	);
}
