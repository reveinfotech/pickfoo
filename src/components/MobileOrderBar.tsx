"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const HIDDEN_ON = ["/app", "/go", "/delete-account", "/join"];

/**
 * Sticky "Order on Pickfoo" bar for phones. Appears once the visitor scrolls
 * past the hero, so there's always one tap between reading and ordering.
 */
export function MobileOrderBar() {
	const pathname = usePathname();
	const [shown, setShown] = useState(false);

	useEffect(() => {
		const onScroll = () => setShown(window.scrollY > 520);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	if (HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
		return null;
	}

	return (
		<div
			className={cn(
				"fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 lg:hidden",
				shown ? "translate-y-0" : "translate-y-full",
			)}
			aria-hidden={!shown}
		>
			<Link
				href="/app"
				tabIndex={shown ? 0 : -1}
				className="flex items-center justify-between gap-3 rounded-2xl bg-ink py-3 pr-3 pl-5 text-cream shadow-2xl shadow-ink/30"
			>
				<span className="leading-tight">
					<span className="block text-[15px] font-bold">Order on Pickfoo</span>
					<span className="block text-xs font-medium opacity-70">
						Free app · Delivering in Mananthavady
					</span>
				</span>
				<span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime text-ink">
					<ArrowRight className="h-5 w-5" />
				</span>
			</Link>
		</div>
	);
}
