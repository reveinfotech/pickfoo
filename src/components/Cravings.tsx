import Image from "next/image";
import Link from "next/link";
import { DishImage } from "@/components/DishImage";
import type { Category } from "@/lib/api";
import { categoryAppLink, topCategories } from "@/lib/categories";
import { CRAVINGS } from "@/lib/dishes";

/** Tiles shown on large screens (7 × 2 grid); phones get a longer rail. */
const DESKTOP_COUNT = 14;
const RAIL_COUNT = 20;

const listClass =
	"no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:px-8 lg:grid lg:grid-cols-7 lg:gap-4 lg:overflow-visible lg:px-0";
const tileClass =
	"group flex flex-col items-center rounded-3xl p-2 text-center transition-colors hover:bg-card";

/**
 * "What are you craving?" row. Uses the app's real categories from
 * customer-api; each tile opens the app's search filtered by that category.
 * Falls back to static dishes linking to /restaurants if the API is down.
 */
export function Cravings({ categories }: { categories: Category[] }) {
	const top = topCategories(categories).slice(0, RAIL_COUNT);

	if (top.length < 7) return <StaticCravings />;

	return (
		<div className="-mx-5 sm:-mx-8 lg:mx-0">
			<ul className={listClass}>
				{top.map((c, i) => (
					<li
						key={c.id}
						className={`w-28 shrink-0 snap-start sm:w-32 lg:w-auto ${i >= DESKTOP_COUNT ? "lg:hidden" : ""}`}
					>
						{/* Plain <a>: a full navigation lets Android/iOS hand the link to the app. */}
						<a href={categoryAppLink(c)} className={tileClass}>
							<span className="relative block aspect-square w-full overflow-hidden rounded-full bg-secondary ring-4 ring-card shadow-md shadow-ink/10 transition group-hover:ring-lime-soft">
								<Image
									src={c.image}
									alt=""
									fill
									sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 150px"
									className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
								/>
							</span>
							<span className="mt-3 text-sm font-semibold leading-tight">{c.name}</span>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}

function StaticCravings() {
	return (
		<div className="-mx-5 sm:-mx-8 lg:mx-0">
			<ul className={listClass}>
				{CRAVINGS.map((c) => (
					<li key={c.name} className="w-28 shrink-0 snap-start sm:w-32 lg:w-auto">
						<Link href="/restaurants" className={tileClass}>
							<span className="relative grid aspect-square w-full place-items-center rounded-full bg-secondary transition-colors group-hover:bg-lime-soft">
								<DishImage
									dish={c.dish}
									alt=""
									sizes="140px"
									className="absolute inset-[14%] h-[72%] w-[72%] object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105"
								/>
							</span>
							<span className="mt-3 text-sm font-semibold leading-tight">{c.name}</span>
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
