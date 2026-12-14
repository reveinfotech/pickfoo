import Image from "next/image";
import { AppDownloadButtons } from "@/components/AppDownloadButtons";
import { DishImage } from "@/components/DishImage";
import { DISHES } from "@/lib/dishes";

/** Closing "get the app" band, used at the bottom of most pages. */
export function AppCta({
	title = "Hungry? Your next meal is a few taps away.",
	body = "Download Pickfoo and order from Mananthavady's favourite kitchens, tracked live to your door.",
}: {
	title?: string;
	body?: string;
}) {
	return (
		<section className="container-premium section-y">
			<div className="relative overflow-hidden rounded-[2rem] bg-lime px-5 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
				<div
					aria-hidden
					className="absolute -right-24 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-white/25 lg:right-10"
				/>
				<div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
					<div className="text-ink">
						<h2 className="font-display text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl">
							{title}
						</h2>
						<p className="mt-4 max-w-lg text-base text-ink/75 sm:text-lg">{body}</p>
						<div className="mt-7 flex flex-wrap items-center gap-6 sm:mt-8">
							<AppDownloadButtons />
							<div className="hidden items-center gap-3 lg:flex">
								<div className="rounded-xl bg-white p-1.5 shadow-sm">
									<Image
										src="/qr-customer-app.png"
										alt="QR code to download the Pickfoo app"
										width={72}
										height={72}
									/>
								</div>
								<p className="max-w-24 text-xs font-medium leading-snug text-ink/70">
									Scan with your phone camera
								</p>
							</div>
						</div>
					</div>
					<div aria-hidden className="relative mx-auto hidden h-64 w-full max-w-md sm:block lg:h-72">
						<DishImage
							dish={DISHES.shawarma}
							alt=""
							sizes="280px"
							className="absolute left-[2%] -top-[4%] w-[60%] animate-float"
						/>
						<DishImage
							dish={DISHES.oreoShake}
							alt=""
							sizes="120px"
							className="absolute right-[2%] top-[2%] w-[28%] animate-float-slow"
						/>
						<DishImage
							dish={DISHES.popcornChicken}
							alt=""
							sizes="200px"
							className="absolute -bottom-[4%] right-[4%] w-[38%]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
