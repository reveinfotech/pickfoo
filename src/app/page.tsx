import Image from 'next/image'
import Link from 'next/link'
import {
	ArrowRight,
	ArrowUpRight,
	Bike,
	CreditCard,
	Heart,
	MapPin,
	Navigation,
	RotateCcw,
	Search,
	Store,
} from 'lucide-react'
import { AppCta } from '@/components/AppCta'
import { AppDownloadButtons } from '@/components/AppDownloadButtons'
import { Cravings } from '@/components/Cravings'
import { DishImage } from '@/components/DishImage'
import { FaqSection } from '@/components/FaqSection'
import { JsonLd } from '@/components/JsonLd'
import { PhoneMockup } from '@/components/PhoneMockup'
import { RestaurantCard } from '@/components/RestaurantCard'
import {
	getBlogPosts,
	getCategories,
	getRestaurants,
	getSiteStats,
} from '@/lib/api'
import { DISHES, PEOPLE } from '@/lib/dishes'
import { rankRestaurants, restaurantListSchema } from '@/lib/restaurants'
import { SERVICE_LOCALITIES, SERVICE_RADIUS_KM, customerFaqs } from '@/lib/seo'
import { formatPostDate } from './blog/format'

export const revalidate = 300

/** Round down to a tidy "at least" figure: 4,167 → 4,100, 537 → 530. */
function atLeast(n: number): string {
	const v =
		n >= 1000
			? Math.floor(n / 100) * 100
			: n >= 100
				? Math.floor(n / 10) * 10
				: Math.floor(n)
	return Math.max(0, v).toLocaleString('en-IN')
}

const appSteps = [
	{
		icon: Search,
		title: 'Find your craving',
		body: 'Search dishes or browse restaurants, cafés, bakeries and juice bars near you.',
	},
	{
		icon: CreditCard,
		title: 'Pay securely',
		body: 'UPI, cards or net banking. The delivery fee is shown before you pay.',
	},
	{
		icon: Navigation,
		title: 'Track it live',
		body: 'Follow your order from the kitchen to your door on the map.',
	},
	{
		icon: RotateCcw,
		title: 'Reorder in a tap',
		body: 'Your past orders and wishlist are saved, so favourites are one tap away.',
	},
]

const promises = [
	{
		icon: MapPin,
		title: 'Beyond the town centre',
		body: `Homes, homestays and resorts up to ${SERVICE_RADIUS_KM} km around Mananthavady.`,
	},
	{
		icon: Bike,
		title: 'Local riders',
		body: 'Delivery partners who know the shortcuts, the landmarks and the hills.',
	},
	{
		icon: Store,
		title: 'Restaurants you already know',
		body: 'Some of the best restaurants in Wayanad, each checked before it goes live.',
	},
	{
		icon: Heart,
		title: "Mananthavady's first",
		body: 'The first food delivery platform built here, for here, by a team from town.',
	},
]

export default async function Home() {
	const [stats, restaurants, blog, categories] = await Promise.all([
		getSiteStats(),
		getRestaurants(),
		getBlogPosts(1, 3),
		getCategories(),
	])
	const ranked = rankRestaurants(restaurants)
	const featured = ranked.slice(0, 8)
	const openCount = restaurants.filter(r => r.isOpen).length
	const restaurantCount = restaurants.length || stats.restaurants

	return (
		<>
			{featured.length ? (
				<JsonLd
					data={restaurantListSchema(
						featured,
						'Popular restaurants on Pickfoo in Mananthavady',
					)}
				/>
			) : null}

			{/* ── Hero ─────────────────────────────────────────────── */}
			<section className='px-2 pt-2 sm:px-3 sm:pt-3'>
				<div className='section-dark relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]'>
					<div
						aria-hidden
						className='pointer-events-none absolute -right-32 -top-32 h-136 w-136 rounded-full bg-lime/15 blur-[120px]'
					/>
					<div className='container-premium relative grid grid-cols-1 items-center gap-10 pt-24 pb-10 md:pt-32 lg:min-h-[min(calc(100svh-1.5rem),760px)] lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-28 lg:pb-16'>
						<div>
							<p className='eyebrow mb-6'>
								<span className='relative flex h-2 w-2'>
									<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60' />
									<span className='relative inline-flex h-2 w-2 rounded-full bg-lime' />
								</span>
								Now delivering in Mananthavady, Wayanad
							</p>
							<h1 className='font-display text-[2.6rem] font-bold leading-[0.98] sm:text-6xl xl:text-7xl'>
								Your favourite meals,{' '}
								<span className='text-lime'>delivered</span> to your doorstep.
							</h1>
							<p className='mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg'>
								Home delivery in Wayanad from the restaurants people have
								trusted for years: biryani, al faham, shawarma, dosa, shakes and
								more from {restaurantCount} kitchens in Mananthavady. Order in
								the app and track it live, anywhere within {SERVICE_RADIUS_KM}{' '}
								km of town.
							</p>
							<div className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-4'>
								<AppDownloadButtons />
								<Link
									href='/restaurants'
									className='group inline-flex items-center gap-2 text-sm font-semibold text-foreground/85 hover:text-lime'
								>
									Browse restaurants
									<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5' />
								</Link>
							</div>
							<dl className='mt-10 grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:gap-x-8'>
								{[
									{ k: 'Happy customers', v: `${atLeast(stats.customers)}+` },
									{
										k: 'Orders delivered',
										v: `${atLeast(stats.ordersDelivered)}+`,
									},
									{ k: 'Restaurants', v: String(restaurantCount) },
								].map(s => (
									<div key={s.k} className='flex flex-col-reverse'>
										<dt className='text-xs leading-snug text-muted-foreground'>
											{s.k}
										</dt>
										<dd className='font-display text-xl font-bold min-[400px]:text-2xl sm:text-3xl'>
											{s.v}
										</dd>
									</div>
								))}
							</dl>
						</div>

						{/* Dish composition */}
						<div
							aria-hidden
							className='relative mx-auto aspect-square w-full max-w-88 sm:max-w-md lg:max-w-136'
						>
							<div className='absolute inset-[6%] rounded-full border border-white/10' />
							<div className='absolute inset-[16%] rounded-full bg-lime' />
							<DishImage
								dish={DISHES.mojito}
								sizes='160px'
								className='absolute left-[1%] top-[3%] w-[25%] -rotate-6 animate-float-slow'
							/>
							<DishImage
								dish={DISHES.burger}
								sizes='180px'
								className='absolute right-[1%] top-[4%] w-[25%] animate-float'
							/>
							<DishImage
								dish={DISHES.biryani}
								priority
								sizes='(max-width: 1024px) 80vw, 520px'
								className='absolute left-1/2 top-[53%] w-[72%] -translate-x-1/2 -translate-y-1/2'
							/>
							<DishImage
								dish={DISHES.fries}
								sizes='180px'
								className='absolute bottom-[3%] left-[2%] w-[24%] rotate-6'
							/>
							<div className='absolute -bottom-[2%] right-0 w-40 rounded-xl bg-white p-2.5 text-ink shadow-2xl shadow-black/30 sm:bottom-[4%] sm:w-60 sm:rounded-2xl sm:p-3.5'>
								<div className='flex items-center gap-2 sm:gap-3'>
									<span className='grid h-7 w-7 shrink-0 sm:h-9 sm:w-9 place-items-center rounded-full bg-lime'>
										<Bike className='h-3.5 w-3.5 sm:h-4 sm:w-4' />
									</span>
									<div className='leading-tight'>
										<p className='text-xs font-bold sm:text-sm'>
											Your order is on the way
										</p>
										<p className='text-[11px] text-ink/60 sm:text-xs'>
											Arriving in about 12 min
										</p>
									</div>
								</div>
								<div className='mt-2 grid grid-cols-4 gap-1 sm:mt-3'>
									<span className='h-1 rounded-full bg-lime' />
									<span className='h-1 rounded-full bg-lime' />
									<span className='h-1 rounded-full bg-lime' />
									<span className='h-1 rounded-full bg-ink/10' />
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ── Cravings ─────────────────────────────────────────── */}
			<section
				className='container-premium pt-14 pb-6 md:pt-20'
				aria-labelledby='cravings-heading'
			>
				<div className='mb-6 flex items-end justify-between gap-6 md:mb-8'>
					<h2
						id='cravings-heading'
						className='font-display text-3xl font-bold md:text-4xl'
					>
						What are you craving?
					</h2>
					<Link
						href='/restaurants'
						className='group hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-leaf sm:inline-flex'
					>
						All restaurants
						<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5' />
					</Link>
				</div>
				<Cravings categories={categories} />
			</section>

			{/* ── Restaurants ──────────────────────────────────────── */}
			{featured.length ? (
				<section
					className='container-premium section-y'
					aria-labelledby='restaurants-heading'
				>
					<div className='mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
						<div>
							<p className='eyebrow mb-4'>
								{openCount > 0 ? `${openCount} open right now` : 'On Pickfoo'}
							</p>
							<h2
								id='restaurants-heading'
								className='font-display text-3xl font-bold md:text-4xl'
							>
								Popular restaurants in Mananthavady
							</h2>
						</div>
						<Link
							href='/restaurants'
							className='group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:border-foreground/40 md:self-auto'
						>
							See all {restaurants.length}
							<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5' />
						</Link>
					</div>
					<div className='-mx-5 sm:mx-0'>
						<div className='no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4'>
							{featured.map(r => (
								<RestaurantCard
									key={r.id}
									restaurant={r}
									className='w-[78%] shrink-0 snap-start sm:w-auto'
								/>
							))}
						</div>
					</div>
				</section>
			) : null}

			{/* ── The app ──────────────────────────────────────────── */}
			<section className='px-2 sm:px-3' aria-labelledby='app-heading'>
				<div className='section-dark overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]'>
					<div className='container-premium grid grid-cols-1 items-center gap-12 py-16 md:py-20 lg:grid-cols-2 lg:gap-16'>
						<div className='relative mx-auto flex h-104 w-full max-w-md justify-center sm:h-128'>
							<div
								aria-hidden
								className='absolute top-1/2 left-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/15 blur-3xl'
							/>
							<PhoneMockup
								src='/images/app-best-deals.webp'
								alt='Pickfoo app: Best Deals screen with dishes on offer and savings'
								className='absolute top-8 left-[4%] w-[46%] -rotate-6 opacity-90 sm:w-[44%]'
							/>
							<PhoneMockup
								src='/images/app-home-screen.webp'
								alt='Pickfoo app home screen: search, offers, best deals and food categories in Wayanad'
								className='absolute top-0 right-[6%] w-[50%] rotate-3 sm:w-[48%]'
							/>
						</div>
						<div>
							<p className='eyebrow mb-4'>The Pickfoo app</p>
							<h2
								id='app-heading'
								className='font-display text-3xl font-bold leading-[1.05] md:text-5xl'
							>
								Order in under a minute. Track every step.
							</h2>
							<ul className='mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2'>
								{appSteps.map(s => (
									<li key={s.title} className='flex gap-4'>
										<span className='grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-lime'>
											<s.icon className='h-5 w-5' aria-hidden />
										</span>
										<div>
											<h3 className='font-semibold'>{s.title}</h3>
											<p className='mt-1 text-sm leading-relaxed text-muted-foreground'>
												{s.body}
											</p>
										</div>
									</li>
								))}
							</ul>
							<div className='mt-10'>
								<AppDownloadButtons />
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ── Promises ─────────────────────────────────────────── */}
			<section
				className='container-premium section-y'
				aria-labelledby='why-heading'
			>
				<h2
					id='why-heading'
					className='mb-8 font-display text-3xl font-bold md:text-4xl'
				>
					Why Mananthavady orders on Pickfoo
				</h2>
				<div className='grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 sm:gap-4 lg:grid-cols-4'>
					{promises.map(p => (
						<div
							key={p.title}
							className='rounded-3xl border border-border bg-card p-4 sm:p-6'
						>
							<span className='grid h-11 w-11 place-items-center rounded-2xl bg-lime-soft text-leaf'>
								<p.icon className='h-5 w-5' aria-hidden />
							</span>
							<h3 className='mt-4 text-[15px] font-semibold leading-snug sm:mt-5 sm:text-lg'>
								{p.title}
							</h3>
							<p className='mt-1.5 text-[13px] leading-relaxed text-muted-foreground sm:text-sm'>
								{p.body}
							</p>
						</div>
					))}
				</div>
			</section>

			{/* ── At a glance (answer-ready facts for search & AI) ── */}
			<section
				className='container-premium pb-4'
				aria-labelledby='glance-heading'
			>
				<div className='grid grid-cols-1 gap-8 rounded-[2rem] bg-secondary p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14 lg:p-12'>
					<div>
						<p className='eyebrow mb-4 bg-white'>Pickfoo at a glance</p>
						<h2
							id='glance-heading'
							className='font-display text-3xl font-bold leading-[1.05] md:text-4xl'
						>
							Mananthavady&apos;s own food delivery app
						</h2>
						<p className='mt-4 leading-relaxed text-muted-foreground'>
							Pickfoo is an online food delivery app for Wayanad, Kerala, built
							in Mananthavady. It launched on 8 August 2026 as the town&apos;s
							first dedicated delivery platform, bringing local restaurants,
							cafés and bakeries into one app with online payment and live order
							tracking.
						</p>
						<Link
							href='/about'
							className='group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-leaf'
						>
							Read our story
							<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5' />
						</Link>
					</div>
					<dl className='grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3'>
						{[
							{
								k: 'Where',
								v: `Mananthavady and about ${SERVICE_RADIUS_KM} km around it, Wayanad, Kerala`,
							},
							{ k: 'Partner kitchens in', v: SERVICE_LOCALITIES.join(', ') },
							{
								k: 'Restaurants',
								v: `${restaurantCount} restaurants, cafés, bakeries and juice bars`,
							},
							{
								k: 'Hours',
								v: "Each restaurant's own hours, most late morning to 10–11 pm",
							},
							{
								k: 'Payment',
								v: 'Online: UPI, debit/credit card, net banking',
							},
							{
								k: 'Available on',
								v: 'Android (Google Play) and iPhone (App Store)',
							},
						].map(row => (
							<div
								key={row.k}
								className='rounded-2xl bg-card px-4 py-3.5 sm:p-4'
							>
								<dt className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
									{row.k}
								</dt>
								<dd className='mt-1.5 text-sm font-medium leading-relaxed'>
									{row.v}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</section>

			<FaqSection
				faqs={customerFaqs.slice(0, 6)}
				title='Ordering on Pickfoo, answered'
				dish={DISHES.mandi}
			/>

			{/* ── Journal ──────────────────────────────────────────── */}
			{blog.data.length ? (
				<section
					className='container-premium pb-16 md:pb-20'
					aria-labelledby='journal-heading'
				>
					<div className='mb-8 flex items-end justify-between gap-6'>
						<h2
							id='journal-heading'
							className='font-display text-3xl font-bold md:text-4xl'
						>
							From the journal
						</h2>
						<Link
							href='/blog'
							className='group hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-leaf sm:inline-flex'
						>
							All stories
							<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5' />
						</Link>
					</div>
					<div className='no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0'>
						{blog.data.map(post => (
							<Link
								key={post.id}
								href={`/blog/${post.slug}`}
								className='group block w-[78%] shrink-0 snap-start rounded-3xl border border-border bg-card p-2 transition-shadow hover:shadow-xl hover:shadow-ink/8 sm:w-[45%] md:w-auto'
							>
								<div className='relative aspect-16/10 overflow-hidden rounded-2xl bg-secondary'>
									{post.coverImageUrl ? (
										<Image
											src={post.coverImageUrl}
											alt={post.coverImageAlt || post.title}
											fill
											sizes='(max-width: 768px) 80vw, 33vw'
											className='object-cover transition-transform duration-700 group-hover:scale-[1.03]'
										/>
									) : null}
								</div>
								<div className='px-3 pt-4 pb-3'>
									<p className='text-xs font-medium text-muted-foreground'>
										{formatPostDate(post.publishedAt)}
									</p>
									<h3 className='mt-1.5 font-display text-lg font-semibold leading-snug group-hover:text-leaf'>
										{post.title}
									</h3>
								</div>
							</Link>
						))}
					</div>
				</section>
			) : null}

			{/* ── Partners ─────────────────────────────────────────── */}
			<section className='container-premium' aria-labelledby='partners-heading'>
				<h2 id='partners-heading' className='sr-only'>
					Partner with Pickfoo
				</h2>
				<div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
					{[
						{
							title: 'Run a restaurant in Wayanad?',
							body: 'Reach new customers without building a delivery team. Low commission, daily payouts.',
							href: '/join#restaurants',
							cta: 'Become a restaurant partner',
							image: PEOPLE.chef,
							imageClass:
								'absolute -bottom-px right-1 h-auto max-h-[96%] w-[36%] object-contain object-bottom sm:right-4',
						},
						{
							title: 'Know these roads well?',
							body: 'Deliver with Pickfoo on your own hours and get paid every day.',
							href: '/join#riders',
							cta: 'Become a delivery partner',
							image: PEOPLE.rider,
							imageClass:
								'absolute bottom-1 right-0 h-auto max-h-[90%] w-[42%] object-contain object-bottom sm:right-1',
						},
					].map(card => (
						<Link
							key={card.href}
							href={card.href}
							className='group relative flex min-h-48 overflow-hidden rounded-3xl border border-border bg-card p-6 transition-shadow hover:shadow-xl hover:shadow-ink/8 sm:p-8'
						>
							<div className='relative z-10 max-w-[58%]'>
								<h3 className='font-display text-lg font-bold leading-tight sm:text-2xl'>
									{card.title}
								</h3>
								<p className='mt-2 text-sm text-muted-foreground'>
									{card.body}
								</p>
								<p className='mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf'>
									{card.cta}
									<ArrowUpRight className='h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
								</p>
							</div>
							<div
								aria-hidden
								className='absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-lime-soft sm:h-56 sm:w-56'
							/>
							<DishImage
								dish={card.image}
								alt=''
								sizes='260px'
								className={`${card.imageClass} origin-bottom transition-transform duration-500 group-hover:scale-105`}
							/>
						</Link>
					))}
				</div>
			</section>

			<AppCta />
		</>
	)
}
