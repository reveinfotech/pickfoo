import { Mail } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DishImage } from "@/components/DishImage";
import { JsonLd } from "@/components/JsonLd";
import type { Dish } from "@/lib/dishes";
import { faqPageSchema } from "@/lib/seo";

type Faq = { question: string; answer: string };

/** FAQ block + matching FAQPage schema. Use once per page. */
export function FaqSection({
	faqs,
	title = "Questions, answered",
	eyebrow = "FAQ",
	id = "faq",
	dish,
}: {
	faqs: readonly Faq[];
	title?: string;
	eyebrow?: string;
	id?: string;
	/** Decorative dish in the left column (desktop only). */
	dish?: Dish;
}) {
	return (
		<section id={id} className="container-premium section-y scroll-mt-24">
			<JsonLd data={faqPageSchema(faqs)} />
			<div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
				{/* Sticky on desktop so the column stays filled beside long FAQ lists. */}
				<div className="lg:sticky lg:top-28 lg:self-start">
					<p className="eyebrow mb-4">{eyebrow}</p>
					<h2 className="font-display text-3xl font-bold leading-[1.05] md:text-4xl">
						{title}
					</h2>
					{dish ? (
						<div aria-hidden className="relative mt-6 hidden aspect-[5/4] w-full max-w-xs lg:block">
							<div className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-soft" />
							<DishImage
								dish={dish}
								alt=""
								sizes="320px"
								className="absolute left-1/2 top-1/2 w-[92%] -translate-x-1/2 -translate-y-1/2 animate-float-slow"
							/>
						</div>
					) : null}
					<div className="mt-6 flex max-w-xs items-center gap-3 rounded-2xl border border-border bg-card p-4">
						<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime-soft text-leaf">
							<Mail className="h-5 w-5" aria-hidden />
						</span>
						<div className="min-w-0 leading-tight">
							<p className="text-sm font-semibold">Still stuck? Email us</p>
							<a
								href="mailto:contact@pickfoo.in"
								className="text-sm text-muted-foreground underline decoration-leaf/50 underline-offset-4 hover:text-leaf"
							>
								contact@pickfoo.in
							</a>
						</div>
					</div>
				</div>
				<FaqAccordion faqs={faqs} />
			</div>
		</section>
	);
}
