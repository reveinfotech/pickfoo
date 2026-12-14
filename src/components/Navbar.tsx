"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { cn } from "@/lib/utils";

const navItems = [
	{ name: "Restaurants", href: "/restaurants" },
	{ name: "How it works", href: "/features" },
	{ name: "About", href: "/about" },
	{ name: "Journal", href: "/blog" },
	{ name: "Partner with us", href: "/join" },
];

/** Pages whose hero is dark, so the bar starts transparent with light text. */
const DARK_HERO_PATHS = ["/"];

export function Navbar() {
	const [isOpen, setIsOpen] = React.useState(false);
	const [scrolled, setScrolled] = React.useState(false);
	const pathname = usePathname();

	React.useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 16);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const overDark = DARK_HERO_PATHS.includes(pathname) && !scrolled;
	const isActive = (href: string) =>
		pathname === href || pathname.startsWith(`${href}/`);

	return (
		<header
			className={cn(
				"fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color,padding] duration-300",
				overDark
					? // Sit inside the hero card, which starts 8–12px below the viewport top
						"border-b border-transparent bg-transparent pt-3 sm:pt-5"
					: "border-b border-border bg-background/90 backdrop-blur-xl",
			)}
		>
			<div className="container-premium flex h-16 items-center justify-between md:h-18">
				<Link href="/" className="flex items-center" aria-label="Pickfoo home">
					<Image
						src={overDark ? "/logo.png" : "/logo-dark.png"}
						alt="Pickfoo"
						width={130}
						height={28}
						className="h-6 w-auto object-contain"
						priority
					/>
				</Link>

				<nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
					{navItems.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							aria-current={isActive(item.href) ? "page" : undefined}
							className={cn(
								"rounded-full px-4 py-2 text-sm font-medium transition-colors",
								overDark
									? "text-white/75 hover:bg-white/10 hover:text-white"
									: isActive(item.href)
										? "bg-secondary text-foreground"
										: "text-foreground/70 hover:bg-secondary hover:text-foreground",
							)}
						>
							{item.name}
						</Link>
					))}
				</nav>

				<div className="flex items-center gap-2">
					<Link
						href="/app"
						className="group hidden items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-95 sm:inline-flex"
					>
						Order now
						<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
					</Link>

					<Sheet open={isOpen} onOpenChange={setIsOpen}>
						<SheetTrigger asChild>
							<button
								type="button"
								className={cn(
									"grid h-10 w-10 place-items-center rounded-full lg:hidden",
									overDark ? "text-white hover:bg-white/10" : "text-foreground hover:bg-secondary",
								)}
								aria-label="Open menu"
							>
								<Menu className="h-5 w-5" />
							</button>
						</SheetTrigger>
						<SheetContent side="right" className="w-full max-w-sm border-none bg-background p-0">
							<SheetTitle className="sr-only">Menu</SheetTitle>
							<div className="flex h-full flex-col px-6 pt-6 pb-8">
								<Image
									src="/logo-dark.png"
									alt="Pickfoo"
									width={120}
									height={26}
									className="h-6 w-auto self-start object-contain"
								/>
								<nav className="mt-10 flex flex-col" aria-label="Mobile">
									{[{ name: "Home", href: "/" }, ...navItems, { name: "Contact", href: "/contact" }].map(
										(item) => (
											<Link
												key={item.href}
												href={item.href}
												onClick={() => setIsOpen(false)}
												className={cn(
													"flex items-center justify-between border-b border-border py-4 font-display text-2xl font-semibold",
													pathname === item.href ? "text-leaf" : "text-foreground",
												)}
											>
												{item.name}
												<ArrowRight className="h-5 w-5 opacity-30" />
											</Link>
										),
									)}
								</nav>
								<div className="mt-auto space-y-4" onClick={() => setIsOpen(false)}>
									<p className="text-sm text-muted-foreground">
										Order from Mananthavady&apos;s favourite restaurants.
									</p>
									<AppDownloadButtons size="compact" />
								</div>
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	);
}
