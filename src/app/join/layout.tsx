import type { Metadata } from "next";
import { buildPageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(pageSeo.join);

export default function JoinLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
