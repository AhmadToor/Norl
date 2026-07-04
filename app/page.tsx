import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { benefits, tools } from "@/lib/content";
import { getAllArticles, type BlogArticle } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

export const metadata = buildMetadata({
  title: "Norl | Free Invoice Generator for Freelancers and Small Businesses",
  description:
    "Create polished invoices, quotes, and business documents faster with Norl’s free, simple, and professional online tools.",
  path: "/",
  type: "website",
  keywords: ["invoice generator", "free invoice maker", "freelancer invoicing", "small business invoicing"]
});

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="max-w-2xl space-y-2">
      <h2 className="font-heading text-[30px] font-semibold tracking-[-0.05em] text-foreground sm:text-[34px]">
        {title}
      </h2>
      <p className="max-w-xl text-[16px] leading-[1.7] text-muted">{description}</p>
    </div>
  );
};


export default async function HomePage() {
  const articles = await getAllArticles();

  return (
    <div className="pb-10 sm:pb-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Norl Invoice Generator",
          applicationCategory: "BusinessApplication",
          operatingSystem: "All",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
          },
          description:
            "Free online invoice generator for freelancers and small businesses to create polished invoices quickly."
        }}
      />
      <section className="container  py-8 sm:py-10">
        <div className="grid h-full items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] text-muted shadow-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              Calm business tools for freelancers
            </div>

            <div className="space-y-4">
              <h1 className="max-w-2xl font-heading text-[44px] font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-[52px]">
                Professional business tools for invoices and quotes
              </h1>
              <p className="max-w-xl text-[17px] leading-[1.7] text-muted">
                Simple tools, calm typography, and clear documents that help freelancers and small
                businesses look reliable from the first glance.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tools/free-invoice-generator"
                className="inline-flex items-center justify-center rounded-[20px] bg-primary px-5 py-2.5 text-[16px] font-medium text-white shadow-soft transition-colors duration-200 hover:bg-primaryHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Create Invoice
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center justify-center rounded-[20px] border border-border bg-card px-5 py-2.5 text-[16px] font-medium text-foreground shadow-sm transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Browse Tools
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 text-[14px] text-muted">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                No signup
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Fast PDFs
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Built for trust
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 h-28 w-28 rounded-full " />
            <div className="relative hidden lg:flex items-center justify-center overflow-hidden">
              <Image
                src="/invoice.png"
                alt="Invoice preview"
                width={350}
                height={400}
                className=""
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10 sm:py-12 border-t border-border/60">
        <SectionHeading
          title="Tools"
          description="Our focused tools for the core document work most freelancers need."
        />

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group flex h-full flex-col rounded-[20px] border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <tool.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-[22px] font-semibold leading-tight tracking-[-0.05em]">
                {tool.title}
              </h3>
              <p className="mt-2 flex-1 text-[16px] leading-[1.7] text-muted">{tool.description}</p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="text-[13px] font-medium text-primary">{tool.highlight}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container py-10 sm:py-12 border-t border-border/60">
        <SectionHeading
          title="Why us"
          description="Quiet UI, strong contrast, and clear structure keep the product trustworthy."
        />

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="rounded-[20px] border border-border bg-card p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <benefit.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-[22px] font-semibold tracking-[-0.05em]">
                {benefit.title}
              </h3>
              <p className="mt-2 text-[16px] leading-[1.7] text-muted">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-10 sm:py-12 border-t border-border/60">
        <SectionHeading
          title="Latest blogs"
          description="Short, useful articles that support search visibility and user confidence."
        />

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {articles.map((article: BlogArticle) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group rounded-[20px] border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <p className="text-[12px] uppercase tracking-[0.22em] text-primary">{article.category}</p>
              <h3 className="mt-3 font-heading text-[22px] font-semibold leading-tight tracking-[-0.05em]">
                {article.title}
              </h3>
              <p className="mt-2 text-[16px] leading-[1.7] text-muted">{article.excerpt}</p>
              <div className="mt-5 flex items-center justify-between gap-4 text-[13px] text-muted">
                <div>
                  <p className="font-medium text-foreground">{article.author}</p>
                  <p>{article.date}</p>
                </div>
                <p>{article.readTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
