import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getBlogPosts } from "@/lib/api";
import { buildPageMetadata, pageSeo } from "@/lib/seo";
import { formatPostDate } from "./format";

export const metadata: Metadata = buildPageMetadata(pageSeo.blog);

export const revalidate = 60;

export default async function BlogPage({
	searchParams,
}: {
	searchParams: Promise<{ page?: string }>;
}) {
	const { page: pageParam } = await searchParams;
	const page = Math.max(1, Number(pageParam) || 1);
	const { data: posts, totalPages } = await getBlogPosts(page);

	return (
		<div className="pb-24">
			<PageHero
				crumbs={[{ name: "Journal", path: "/blog" }]}
				eyebrow="The Pickfoo journal"
				title={
					<>
						Eating well in <em className="mark">Wayanad</em>
					</>
				}
				lede="The best food spots in Wayanad, what's actually worth eating here, and a few things we've picked up along the way."
			/>

			<section className="container-premium">
				{posts.length === 0 ? (
					<p className="text-center text-muted-foreground py-16">
						New stories are on the way. Check back soon.
					</p>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
						{posts.map((post) => (
							<Link
								key={post.id}
								href={`/blog/${post.slug}`}
								className="group flex flex-col"
							>
								<div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-secondary">
									{post.coverImageUrl ? (
										<Image
											src={post.coverImageUrl}
											alt={post.coverImageAlt || post.title}
											fill
											className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
											sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
										/>
									) : null}
								</div>
								<div className="flex flex-col flex-1 pt-5">
									<h2 className="font-display text-2xl leading-snug mb-3 group-hover:text-leaf transition-colors">
										{post.title}
									</h2>
									{post.excerpt ? (
										<p className="text-muted-foreground leading-relaxed line-clamp-3 mb-4">
											{post.excerpt}
										</p>
									) : null}
									<p className="mt-auto text-sm text-muted-foreground">
										{formatPostDate(post.publishedAt)}
										{post.author ? ` · ${post.author}` : ""}
									</p>
								</div>
							</Link>
						))}
					</div>
				)}

				{totalPages > 1 ? (
					<nav
						className="flex items-center justify-center gap-4 mt-12"
						aria-label="Journal pages"
					>
						{page > 1 ? (
							<Link
								href={page === 2 ? "/blog" : `/blog?page=${page - 1}`}
								className="inline-flex items-center gap-2 rounded-full border px-5 py-2 font-medium hover:border-primary hover:text-leaf"
							>
								<ArrowLeft className="w-4 h-4" />
								Newer
							</Link>
						) : null}
						<span className="text-sm text-muted-foreground">
							Page {page} of {totalPages}
						</span>
						{page < totalPages ? (
							<Link
								href={`/blog?page=${page + 1}`}
								className="inline-flex items-center gap-2 rounded-full border px-5 py-2 font-medium hover:border-primary hover:text-leaf"
							>
								Older
								<ArrowRight className="w-4 h-4" />
							</Link>
						) : null}
					</nav>
				) : null}
			</section>
		</div>
	);
}
