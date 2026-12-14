import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MobileOrderBar } from "@/components/MobileOrderBar";
import Script from "next/script";
import {
	BRAND_NAME,
	OG_IMAGE,
	SITE_URL,
	localBusinessSchema,
	mobileAppSchema,
	organizationSchema,
	pageSeo,
	websiteSchema,
} from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
	variable: "--font-bricolage",
	subsets: ["latin"],
	display: "swap",
});

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	display: "swap",
});

export const viewport: Viewport = {
	themeColor: "#fbf8f3",
	colorScheme: "light",
};

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: pageSeo.home.title,
		template: `%s | ${BRAND_NAME}`,
	},
	description: pageSeo.home.description,
	authors: [{ name: "Pickfoo Private Limited" }],
	creator: "Pickfoo Private Limited",
	formatDetection: { telephone: false },
	applicationName: BRAND_NAME,
	openGraph: {
		title: pageSeo.home.title,
		description: pageSeo.home.description,
		type: "website",
		locale: "en_IN",
		siteName: BRAND_NAME,
		url: SITE_URL,
		images: [OG_IMAGE],
	},
	twitter: {
		card: "summary_large_image",
		title: pageSeo.home.title,
		description: pageSeo.home.description,
		images: [OG_IMAGE.url],
	},
	keywords: [
		"Pickfoo",
		"online food delivery Wayanad",
		"online food delivery in Mananthavady",
		"food delivery Mananthavady",
		"home delivery in Wayanad",
		"home delivery in Mananthavady",
		"best restaurants in Wayanad",
		"best restaurants in Mananthavady",
		"best food spots in Wayanad",
		"food spots in Mananthavady",
		"Wayanad special food",
		"order food online Mananthavady",
		"food delivery app Wayanad",
		"food delivery Kerala",
		"restaurant partner Wayanad",
		"delivery partner Wayanad",
	],
	category: "Food delivery",
	robots: { index: true, follow: true },
	alternates: {
		canonical: SITE_URL,
	},
	verification: {
		google: "RRUSwFySCefoCwdhM-gY9NDIx5lue3JqIMmIUXa3tI8",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en-IN" className="scroll-smooth" suppressHydrationWarning={true}>
			<head>
				<JsonLd
					data={[organizationSchema, localBusinessSchema, websiteSchema, mobileAppSchema]}
				/>
			</head>
			<body
				className={`${bricolage.variable} ${inter.variable} antialiased`}
				suppressHydrationWarning={true}
			>
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=G-BFCPEWVPK8"
					strategy="afterInteractive"
				/>
				<Script id="google-analytics" strategy="afterInteractive">
					{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-BFCPEWVPK8');
        `}
				</Script>
				<div className="flex flex-col min-h-screen">
					<Navbar />
					<main className="grow">{children}</main>
					<Footer />
					<MobileOrderBar />
				</div>
			</body>
		</html>
	);
}
