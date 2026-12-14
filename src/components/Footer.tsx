import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { ADDRESS, CONTACT_EMAIL, LEGAL_NAME, SOCIAL_PROFILES } from "@/lib/seo";

const socialLinks = [
	{ href: SOCIAL_PROFILES.instagram, Icon: Instagram, label: "Instagram" },
	{ href: SOCIAL_PROFILES.facebook, Icon: Facebook, label: "Facebook" },
	{ href: SOCIAL_PROFILES.linkedin, Icon: Linkedin, label: "LinkedIn" },
	{ href: SOCIAL_PROFILES.youtube, Icon: Youtube, label: "YouTube" },
].filter((s) => Boolean(s.href));

type FooterLink = { name: string; href: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
	{
		title: "Order",
		links: [
			{ name: "All restaurants", href: "/restaurants" },
			{ name: "Food delivery in Mananthavady", href: "/mananthavady" },
			{ name: "Food delivery in Wayanad", href: "/wayanad" },
			{ name: "Download the app", href: "/app" },
		],
	},
	{
		title: "Company",
		links: [
			{ name: "About us", href: "/about" },
			{ name: "How it works", href: "/features" },
			{ name: "Journal", href: "/blog" },
			{ name: "Contact", href: "/contact" },
		],
	},
	{
		title: "Partners",
		links: [
			{ name: "Restaurant partner", href: "/join#restaurants" },
			{ name: "Delivery partner", href: "/join#riders" },
			{ name: "Restaurant portal", href: "https://restaurant.pickfoo.in/", external: true },
		],
	},
	{
		title: "Help",
		links: [
			{ name: "Help & support", href: "/support" },
			{ name: "Refund policy", href: "/refund-policy" },
			{ name: "Privacy policy", href: "/privacy" },
			{ name: "Terms & conditions", href: "/terms" },
			{ name: "Cookie policy", href: "/cookie-policy" },
			{ name: "Delete account", href: "/delete-account" },
		],
	},
];

export function Footer() {
	return (
		<footer className="section-dark mt-8 rounded-t-[2rem] pt-16 pb-28 lg:pb-10">
			<div className="container-premium">
				<div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
					<div className="col-span-2 space-y-6 md:col-span-4 lg:col-span-1 lg:pr-8">
						<Link href="/" className="inline-block" aria-label="Pickfoo home">
							<Image
								src="/logo.png"
								alt="Pickfoo"
								width={160}
								height={34}
								className="h-8 w-auto object-contain"
							/>
						</Link>
						<p className="max-w-xs leading-relaxed text-muted-foreground">
							Food delivery from Mananthavady&apos;s favourite restaurants, made
							in Wayanad.
						</p>
						<AppDownloadButtons size="compact" />
						{socialLinks.length ? (
							<div className="flex gap-2">
								{socialLinks.map(({ href, Icon, label }) => (
									<a
										key={label}
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`Pickfoo on ${label}`}
										className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/70 transition-colors hover:border-lime hover:text-lime"
									>
										<Icon className="h-4 w-4" />
									</a>
								))}
							</div>
						) : null}
					</div>

					{columns.map((col) => (
						<div key={col.title}>
							<h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
								{col.title}
							</h2>
							<ul className="space-y-3 text-sm">
								{col.links.map((link) => (
									<li key={link.name}>
										{link.external ? (
											<a
												href={link.href}
												target="_blank"
												rel="noopener noreferrer"
												className="text-foreground/75 transition-colors hover:text-lime"
											>
												{link.name}
											</a>
										) : (
											<Link
												href={link.href}
												className="text-foreground/75 transition-colors hover:text-lime"
											>
												{link.name}
											</Link>
										)}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
					<address className="not-italic">
						{LEGAL_NAME} · {ADDRESS.addressLocality}, Wayanad, {ADDRESS.addressRegion}{" "}
						{ADDRESS.postalCode} ·{" "}
						<a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-lime">
							{CONTACT_EMAIL}
						</a>
					</address>
					<p>
						© {new Date().getFullYear()} {LEGAL_NAME}.{" "}
						<Link href="/cookie-policy#cookie-settings" className="hover:text-lime">
							Cookie settings
						</Link>
					</p>
				</div>
			</div>
		</footer>
	);
}
