"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type FilterOption = { key: string; label: string; count: number };

/** Chips that set data-filter on the grid; CSS in globals.css hides the rest. */
export function RestaurantFilter({
	options,
	children,
}: {
	options: FilterOption[];
	children: React.ReactNode;
}) {
	const [active, setActive] = useState("all");

	return (
		<>
			<div
				role="toolbar"
				aria-label="Filter restaurants"
				className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 md:mx-0 md:flex-wrap md:px-0"
			>
				{options.map((o) => (
					<button
						key={o.key}
						type="button"
						aria-pressed={active === o.key}
						onClick={() => setActive(o.key)}
						className={cn(
							"shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
							active === o.key
								? "border-foreground bg-foreground text-background"
								: "border-border text-foreground/80 hover:border-foreground/40",
						)}
					>
						{o.label}
						<span className="ml-1.5 opacity-50">{o.count}</span>
					</button>
				))}
			</div>
			<div data-filter={active}>{children}</div>
		</>
	);
}
