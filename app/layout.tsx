import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import RevealOnScroll from "@/components/RevealOnScroll";
import { description, profile, SITE_URL, tagline } from "@/data/site";
import { hasResume, resumeHref } from "@/lib/resume";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const title = `${profile.name} | ${tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: SITE_URL }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
};

// Read at build time. The beacon only ships once the token is set in the Netlify environment.
const analyticsToken = process.env.CF_WEB_ANALYTICS_TOKEN;

// Runs before first paint so the theme shows without a flash. Dark is the default until a visitor picks light.
// Netlify's production CDN adds a comment and line breaks to <head>. React rejects the stray whitespace when it
// hydrates and then rebuilds the page, so the script removes empty text nodes from <head> first.
const themeScript = `(function(){var d=document.documentElement,n=document.head.firstChild,x;while(n){x=n.nextSibling;if(n.nodeType===3&&!n.data.trim())n.remove();n=x}d.classList.add("js");var t;try{t=localStorage.getItem("theme")}catch(e){}d.dataset.theme=t==="light"?"light":"dark"})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Header resumeHref={hasResume ? resumeHref : undefined} />
        {children}
        <RevealOnScroll />
        {analyticsToken && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
