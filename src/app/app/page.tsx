import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { PhoneMockup } from "@/components/PhoneMockup";
import {
	APP_STORE_URL,
	PLAY_STORE_URL,
	buildPageMetadata,
	pageSeo,
} from "@/lib/seo";

export const metadata: Metadata = {
	...buildPageMetadata(pageSeo.app),
	robots: { index: true, follow: true },
};

function detectStoreUrl(userAgent: string): string | null {
	const ua = userAgent || "";
	const isIOS =
		/iPad|iPhone|iPod/i.test(ua) ||
		(/Macintosh/i.test(ua) && /Mobile/i.test(ua));
	const isAndroid = /Android/i.test(ua);

	if (isIOS) return APP_STORE_URL;
	if (isAndroid) return PLAY_STORE_URL;
	return null;
}

export default async function AppDownloadPage() {
	const headerList = await headers();
	const storeUrl = detectStoreUrl(headerList.get("user-agent") ?? "");

	if (storeUrl) {
		redirect(storeUrl);
	}

	return (
		<section className="container-premium pt-24 pb-16 md:pt-32 md:pb-20">
			<div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-24">
				<div>
					<p className="eyebrow mb-6">Get the app</p>
					<h1 className="font-display text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl">
						Download <em className="mark">Pickfoo</em>, order in minutes
					</h1>
					<p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
						Online food delivery in Mananthavady and Wayanad, right from your phone.
						Browse local restaurants, pay online and track your order live.
					</p>
					<div className="mt-10">
						<AppDownloadButtons />
					</div>
					<div className="mt-12 flex items-center gap-5">
						<div className="rounded-2xl bg-white p-3">
							<Image
								src="/qr-customer-app.png"
								alt="QR code to download the Pickfoo customer app"
								width={132}
								height={132}
								priority
							/>
						</div>
						<p className="max-w-48 text-sm leading-relaxed text-muted-foreground">
							On a computer? Scan this with your phone camera to get the app.
						</p>
					</div>
				</div>
				<div className="relative mx-auto h-[30rem] w-full max-w-md sm:h-[36rem]">
					<div aria-hidden className="absolute inset-[10%] rounded-full bg-lime-soft" />
					<PhoneMockup
						src="/images/app-best-deals.webp"
						alt="Pickfoo app: Best Deals screen with dishes on offer"
						className="absolute top-10 left-[2%] w-[46%] -rotate-6"
					/>
					<PhoneMockup
						src="/images/app-home-screen.webp"
						alt="Pickfoo app home screen: search, offers and food categories"
						priority
						className="absolute top-0 right-[4%] w-[52%] rotate-3"
					/>
				</div>
			</div>
		</section>
	);
}
