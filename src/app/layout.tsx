import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import Script from "next/script";
import "./globals.css";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { gaId } from "@/lib/analytics";
import { siteUrl } from "@/lib/utils";

const title = `${profile.name} | ${profile.title}`;
const description = `${profile.name} is a Digital Marketer and Freelancer from ${profile.location}, offering Facebook marketing, SEO, social media management and creative graphic design through ${profile.brand}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  title,
  description,
  alternates: { canonical: siteUrl ? "/" : undefined },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: profile.name,
    images: [{ url: profile.photo, width: profile.photoSize.width, height: profile.photoSize.height, alt: profile.name }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [profile.photo],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#12101a" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sameAs = [socialLinks.facebook, socialLinks.linkedin, socialLinks.instagram].filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: profile.email,
    address: { "@type": "PostalAddress", addressLocality: "Lakshmipur", addressCountry: "BD" },
    image: siteUrl ? `${siteUrl}${profile.photo}` : profile.photo,
    ...(siteUrl ? { url: siteUrl } : {}),
    sameAs,
    brand: { "@type": "Brand", name: profile.brand },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
