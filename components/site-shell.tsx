import Link from "next/link";
import { type ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { navigation } from "@/lib/content";
import { DynamicLogo } from "./dynamic-logo";

export function SiteShell({ children }: { children: ReactNode }) {
 
  return (
    <div className="relative min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-card/80 backdrop-blur-xl">
        <div className="container flex min-h-[64px] items-center justify-between gap-5 py-2">
          <DynamicLogo /> 
          

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[16px] text-muted transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/tools/web-proposal"
              className="inline-flex items-center justify-center rounded-[20px] border border-primary bg-primary px-4 py-2.5 text-xs w-max md:text-[14px] font-medium text-white shadow-sm transition-colors duration-200 hover:bg-primaryHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Create Free Proposal
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>{children}</main>

      <footer className="border-t border-border bg-card">
        <div className="container py-10 sm:py-12">
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            <div className="space-y-4">
              <DynamicLogo />
              <p className="max-w-sm text-[16px] leading-7 text-muted">
                Modern tools for freelancers and small businesses.
                Create proposals, contracts, invoices, and quotes without friction.
              </p>
            </div>

            <nav aria-label="Footer tools" className="space-y-4">
              <h3 className="font-heading text-[16px] font-semibold tracking-[-0.04em] text-foreground">
                Tools
              </h3>
              <div className="flex flex-col gap-3">
                <Link href="/tools/web-proposal" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  Free Proposal Generator
                </Link>
                <Link href="/tools/free-invoice-generator" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  Free Invoice Generator
                </Link>
                <Link href="/tools/web-proposal" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  Contract Templates
                </Link>
              </div>
            </nav>

            <nav aria-label="Footer resources" className="space-y-4">
              <h3 className="font-heading text-[16px] font-semibold tracking-[-0.04em] text-foreground">
                Resources
              </h3>
              <div className="flex flex-col gap-3">
                <Link href="/blog" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  Blogs
                </Link>
              </div>
            </nav>

            <nav aria-label="Footer company" className="space-y-4">
              <h3 className="font-heading text-[16px] font-semibold tracking-[-0.04em] text-foreground">
                Company
              </h3>
              <div className="flex flex-col gap-3">
                <Link href="/about" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  About
                </Link>
                <Link href="/contact" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  Contact
                </Link>
                <Link href="/privacy" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-[16px] text-muted transition-colors hover:text-foreground">
                  Terms
                </Link>
              </div>
            </nav>
          </div>

          <div className="mt-10 text-center  md:flex items-center justify-center border-t border-border pt-6">
            <p className="text-[15px] font-medium text-foreground">© 2026 Norl</p>
            <p className="text-[15px] leading-7 text-muted"><span className="hidden md:inline mx-2">|</span>Simple tools for modern businesses.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
