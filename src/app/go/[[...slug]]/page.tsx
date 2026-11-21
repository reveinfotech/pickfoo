import type { Metadata } from "next";
import Link from "next/link";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import {
	APP_DOWNLOAD_URL,
	APP_STORE_URL,
	PLAY_STORE_URL,
	SITE_URL,
	buildPageMetadata,
} from "@/lib/seo";

type GoPageProps = {
	params: Promise<{ slug?: string[] }>;
};

function describePath(slug: string[] | undefined): string {
	if (!slug || slug.length === 0) return "Pickfoo";
	const [head, id] = slug;
	switch (head) {
		case "r":
			return id ? "Open this restaurant in the Pickfoo app" : "Restaurant";
		case "d":
			return id ? "Open this dish in the Pickfoo app" : "Dish";
		case "cart":
			return "Open your cart in the Pickfoo app";
		case "profile":
			return "Open your profile in the Pickfoo app";
		case "orders":
			return id
				? "Open this order in the Pickfoo app"
				: "Open your orders in the Pickfoo app";
		case "home":
			return "Open Pickfoo";
		default:
			return "Open Pickfoo";
	}
}

export async function generateMetadata({
	params,
}: GoPageProps): Promise<Metadata> {
	const { slug } = await params;
	const path = `/go${slug?.length ? `/${slug.join("/")}` : ""}`;
	return {
		...buildPageMetadata({
			title: "Open in Pickfoo",
			description: describePath(slug),
			path,
		}),
		robots: { index: false, follow: false },
	};
}

export default async function GoDeepLinkFallbackPage({ params }: GoPageProps) {
	const { slug } = await params;
	const path = `/go${slug?.length ? `/${slug.join("/")}` : ""}`;
	const appLink = `${SITE_URL}${path}`;
	const headline = describePath(slug);

	return (
		<div className="container-premium pt-28 pb-20 max-w-2xl">
			<div className="text-center space-y-6">
				<p className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-bold uppercase tracking-wider">
					Open in app
				</p>
				<h1 className="text-3xl md:text-4xl font-bold font-outfit">
					{headline}
				</h1>
				<p className="text-muted-foreground text-base leading-relaxed max-w-lg mx-auto">
					If the Pickfoo app is installed, this link should open it
					automatically. Otherwise download the app below — after install,
					open the same link again.
				</p>

				<div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
					<a
						href={appLink}
						className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-6 py-3 text-sm font-bold hover:opacity-90 transition"
					>
						Try open app
					</a>
					<a
						href={APP_DOWNLOAD_URL}
						className="inline-flex items-center justify-center rounded-xl border border-primary/25 px-6 py-3 text-sm font-bold hover:bg-primary/5 transition"
					>
						Get the app
					</a>
				</div>

				<div className="flex justify-center pt-4">
					<AppDownloadButtons />
				</div>

				<p className="text-xs text-muted-foreground pt-4">
					Stores:{" "}
					<Link href={PLAY_STORE_URL} className="underline underline-offset-2">
						Google Play
					</Link>
					{" · "}
					<Link href={APP_STORE_URL} className="underline underline-offset-2">
						App Store
					</Link>
				</p>
			</div>
		</div>
	);
}
