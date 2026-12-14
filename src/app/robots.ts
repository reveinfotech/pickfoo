import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** AI answer engines we want citing Pickfoo; listed explicitly so intent is clear. */
const AI_CRAWLERS = [
	"GPTBot",
	"OAI-SearchBot",
	"ChatGPT-User",
	"ClaudeBot",
	"Claude-SearchBot",
	"PerplexityBot",
	"Google-Extended",
	"Applebot-Extended",
	"Bingbot",
];

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			// /go/ (app deep links) stays crawlable on purpose: those pages carry
			// noindex, which crawlers only see if they may fetch them.
			{ userAgent: "*", allow: "/" },
			{ userAgent: AI_CRAWLERS, allow: "/" },
		],
		sitemap: `${SITE_URL}/sitemap.xml`,
		host: SITE_URL,
	};
}
