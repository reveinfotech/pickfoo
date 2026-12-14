import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DishImage } from "@/components/DishImage";
import { JsonLd } from "@/components/JsonLd";
import type { Dish } from "@/lib/dishes";
import { breadcrumbSchema } from "@/lib/seo";

type Crumb = { name: string; path: string };

/**
 * Standard header for inner pages: breadcrumb (visible + schema), eyebrow,
 * H1 and lede, with an optional cut-out dish (or two) on the right.
 */
export function PageHero({
	crumbs,
	eyebrow,
	title,
	lede,
	dish,
	sideDish,
	children,
}: {
	crumbs: Crumb[];
	eyebrow?: string;
	title: React.ReactNode;
	lede?: React.ReactNode;
	dish?: Dish;
	sideDish?: Dish;
	children?: React.ReactNode;
}) {
	return (
		<section className="container-premium pt-24 pb-12 md:pt-32 md:pb-16">
			<JsonLd data={breadcrumbSchema(crumbs)} />
			<nav aria-label="Breadcrumb" className="mb-8">
				<ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground">
					<li>
						<Link href="/" className="hover:text-foreground">
							Home
						</Link>
					</li>
					{crumbs.map((c, i) => (
						<li key={c.path} className="flex items-center gap-1.5">
							<ChevronRight className="h-3 w-3" aria-hidden />
							{i === crumbs.length - 1 ? (
								<span aria-current="page" className="text-foreground">
									{c.name}
								</span>
							) : (
								<Link href={c.path} className="hover:text-foreground">
									{c.name}
								</Link>
							)}
						</li>
					))}
				</ol>
			</nav>
			<div
				className={
					dish
						? "grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16"
						: "max-w-3xl"
				}
			>
				<div>
					{eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
					<h1 className="font-display text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl">
						{title}
					</h1>
					{lede ? (
						<p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
							{lede}
						</p>
					) : null}
					{children ? <div className="mt-8">{children}</div> : null}
				</div>
				{dish ? (
					<div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-md md:block">
						<div className="absolute inset-[8%] rounded-full bg-lime-soft" />
						<div className="absolute inset-[22%] rounded-full bg-lime/60" />
						<DishImage
							dish={dish}
							alt=""
							priority
							sizes="(max-width: 1024px) 60vw, 420px"
							className="absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2"
						/>
						{sideDish ? (
							<DishImage
								dish={sideDish}
								alt=""
								sizes="140px"
								className="absolute right-0 bottom-[6%] w-[30%] animate-float"
							/>
						) : null}
					</div>
				) : null}
			</div>
		</section>
	);
}
