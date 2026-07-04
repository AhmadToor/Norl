import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading"
});

export const metadata: Metadata = buildMetadata({
  title: "Norl | Free Invoice Generator & Business Tools",
  description:
    "Create professional invoices and business documents with Norl’s free, fast, and accessible tools for freelancers and small teams.",
  path: "/",
  type: "website",
  keywords: [
    "free invoice generator",
    "invoice maker",
    "invoice template",
    "small business tools",
    "freelancer invoicing"
  ]
});

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xh1wbpb84q");
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6MKRWHD3XP"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-6MKRWHD3XP');
          `}
        </Script>
      </head>
      <body className="bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                try {
                  const stored = localStorage.getItem('norl-theme');
                  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light');
                  document.documentElement.dataset.theme = theme;
                } catch (error) {}
              })();
            `
          }}
        />
        <JsonLd
          schema={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Norl",
            url: process.env.NEXT_PUBLIC_SITE_URL || "https://norl.vercel.app",
            logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://norl.vercel.app"}/logo.png`,
            sameAs: ["https://www.linkedin.com/"],
            description:
              "Norl builds free and professional invoicing and business tools for freelancers and small teams."
          }}
        />
        <JsonLd
          schema={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Norl",
            url: "https://norl.app",
            potentialAction: {
              "@type": "SearchAction",
              target: `${process.env.NEXT_PUBLIC_SITE_URL || "https://norl.vercel.app"}/tools/free-invoice-generator`,
              "query-input": "required name=search_term"
            }
          }}
        />
        <div className="relative min-h-screen overflow-x-hidden bg-background">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.08),_transparent_60%)]" />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-full"
            style={{
              background:
                "linear-gradient(to bottom, rgba(var(--background), 0.88), rgb(var(--background)))"
            }}
          />
          <SiteShell>{children}</SiteShell>
        </div>
      </body>
    </html>
  );
}
