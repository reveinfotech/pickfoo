import Image from 'next/image'
import { Clock, Star } from 'lucide-react'
import type { Restaurant } from '@/lib/api'
import {
	isNew,
	restaurantAppLink,
	showRating,
	slugify,
	todaysHours,
	typeLabels,
} from '@/lib/restaurants'
import { cn } from '@/lib/utils'

export function RestaurantCard({
	restaurant: r,
	priority = false,
	compactOnMobile = false,
	className,
}: {
	restaurant: Restaurant
	priority?: boolean
	/** Below sm: a short row (photo left, details right) instead of a tall card. For long lists. */
	compactOnMobile?: boolean
	className?: string
}) {
	const hours = todaysHours(r)
	const labels = typeLabels(r)
	const rated = showRating(r)
	/** Image badges: hidden in the mobile row, where the status line below shows them instead. */
	const badge = compactOnMobile ? 'hidden sm:inline-flex' : 'inline-flex'

	return (
		<article
			id={slugify(r.name)}
			className={cn(
				'group relative flex rounded-3xl border border-border bg-card p-2 scroll-mt-28 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/8',
				compactOnMobile
					? 'flex-row items-center gap-1 rounded-2xl sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-3xl'
					: 'flex-col',
				className,
			)}
		>
			<div
				className={cn(
					'relative overflow-hidden rounded-2xl bg-secondary sm:aspect-4/3',
					compactOnMobile
						? 'aspect-square w-24 shrink-0 rounded-xl min-[400px]:w-28 sm:w-auto sm:rounded-2xl'
						: 'aspect-16/10',
				)}
			>
				{r.image ? (
					<Image
						src={r.image}
						alt={`${r.name}, ${r.locality}`}
						fill
						priority={priority}
						sizes={
							compactOnMobile
								? '(max-width: 640px) 112px, (max-width: 1024px) 45vw, 25vw'
								: '(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 25vw'
						}
						className='object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]'
					/>
				) : (
					<div className='absolute inset-0 grid place-items-center font-display text-4xl text-muted-foreground/40'>
						{r.name.charAt(0)}
					</div>
				)}
				<div className='absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-transparent' />
				<span
					className={cn(
						'absolute left-3 top-3 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md',
						badge,
						r.isOpen ? 'bg-black/45 text-white' : 'bg-black/60 text-white/70',
					)}
				>
					<span
						className={cn(
							'h-1.5 w-1.5 rounded-full',
							r.isOpen ? 'bg-lime' : 'bg-white/40',
						)}
					/>
					{r.isOpen ? 'Open now' : 'Closed'}
				</span>
				{rated ? (
					<span
						className={cn(
							'absolute right-3 top-3 items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-ink',
							badge,
						)}
					>
						<Star className='h-3 w-3 fill-current' aria-hidden />
						{r.rating.toFixed(1)}
						<span className='sr-only'>
							{' '}
							out of 5 from {r.numReviews} ratings
						</span>
					</span>
				) : isNew(r) ? (
					<span
						className={cn(
							'absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground',
							badge,
						)}
					>
						New
					</span>
				) : null}
			</div>

			<div
				className={cn(
					'flex min-w-0 flex-1 flex-col gap-1.5',
					compactOnMobile
						? 'gap-1 px-3 py-1 sm:gap-1.5 sm:px-3 sm:pt-4 sm:pb-3'
						: 'px-3 pt-4 pb-3',
				)}
			>
				{compactOnMobile ? (
					<p className='flex items-center gap-2 text-[11px] font-semibold text-muted-foreground sm:hidden'>
						<span
							className={cn(
								'inline-flex items-center gap-1',
								r.isOpen && 'text-leaf',
							)}
						>
							<span
								className={cn(
									'h-1.5 w-1.5 rounded-full',
									r.isOpen ? 'bg-lime' : 'bg-muted-foreground/40',
								)}
							/>
							{r.isOpen ? 'Open now' : 'Closed'}
						</span>
						{rated ? (
							<span
								className='inline-flex items-center gap-0.5 text-ink'
								aria-hidden
							>
								<Star className='h-3 w-3 fill-current' />
								{r.rating.toFixed(1)}
							</span>
						) : isNew(r) ? (
							<span className='rounded-full bg-primary px-1.5 py-px text-[10px] font-bold text-primary-foreground'>
								New
							</span>
						) : null}
					</p>
				) : null}
				<h3
					className={cn(
						'font-display font-semibold leading-tight',
						compactOnMobile ? 'text-base sm:text-lg' : 'text-lg',
					)}
				>
					<a
						href={restaurantAppLink(r)}
						className='after:absolute after:inset-0 focus-visible:outline-none'
						aria-label={`Order from ${r.name} on Pickfoo`}
					>
						{r.name}
					</a>
				</h3>
				<p
					className={cn(
						'text-muted-foreground',
						compactOnMobile
							? 'line-clamp-2 text-xs sm:line-clamp-none sm:text-sm'
							: 'text-sm',
					)}
				>
					{labels.join(' · ')}
					{labels.length ? ' · ' : ''}
					{r.locality}
				</p>
				{hours ? (
					<p
						className={cn(
							'mt-auto flex items-center gap-1.5 text-xs font-medium text-muted-foreground',
							compactOnMobile ? 'pt-0.5 sm:pt-2' : 'pt-2',
						)}
					>
						<Clock className='h-3.5 w-3.5' aria-hidden />
						Today {hours}
					</p>
				) : null}
			</div>
		</article>
	)
}
