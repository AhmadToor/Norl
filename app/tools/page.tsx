import Link from "next/link";
import { ArrowRight, CheckCircle2, type LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";
import { tools } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

export const metadata = buildMetadata({
  title: "Free Business Tools | Norl",
  description:
    "Explore Norl’s free business tools, including invoice generation, proposal documents, and simple admin resources for modern teams.",
  path: "/tools",
  type: "website",
  keywords: ["business tools", "invoice tools", "free business tools", "freelancer tools"]
});

export default function ToolsPage() {
  return (
    <div className="container py-10 sm:py-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: tools.map((tool, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${process.env.NEXT_PUBLIC_SITE_URL}/tools/${tool.slug}`,
            name: tool.title
          }))
        }}
      />
      <div className="space-y-4 mx-auto text-center mt-6">
        <h1 className="font-heading text-[38px] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[50px]">
          Business tools
        </h1>
        <p className="text-[16px] leading-[1.7] text-muted">
          Invoices, quotes, VAT, and profit tools presented with a simple, trustworthy interface.
        </p>
      </div>
 
      <div className="md:mt-16 mt-10 grid gap-4 md:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group rounded-[20px] border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-soft"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                {
                  // Resolve icon by name to avoid passing component functions across server/client boundary
                  (() => {
                    const iconName = typeof tool.icon === 'string' ? tool.icon : 'FileText';
                    const Icon = (Icons as unknown as Record<string, LucideIcon>)[iconName] ?? Icons.FileText;
                    return <Icon className="h-5 w-5" aria-hidden="true" />;
                  })()
                }
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1 text-[13px] font-medium text-primary">
                <CheckCircle2 className="h-4 w-4" />
                Ready
              </span>
            </div>
            <h2 className="mt-4 font-heading text-[24px] font-semibold tracking-[-0.05em]">
              {tool.title}
            </h2>
            <p className="mt-2 text-[16px] leading-[1.7] text-muted">{tool.longDescription}</p>
            <div className="mt-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <span className="text-[12px] font-medium text-primary">{tool.highlight}</span>
              <span className="inline-flex justify-center h-10 items-center gap-2 rounded-[20px] border border-border bg-card px-4 text-[13px] font-medium text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                {tool.cta}
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
