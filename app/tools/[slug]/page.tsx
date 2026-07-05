import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { benefits, tools } from "@/lib/content";
import { getAllArticles } from "@/lib/blog";
import { ToolPageClient } from "@/components/tool-page-client";
import { buildMetadata } from "@/lib/seo";
import { InvoiceProvider } from "@/lib/invoiceContext";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools.find((entry) => entry.slug === slug);

  if (!tool) {
    return buildMetadata({
      title: "Tool Not Found | Norl",
      description: "The requested tool page could not be found.",
      path: `/tools/${slug}`
    });
  }

  return buildMetadata({
    title: `${tool.title} | Norl`,
    description: tool.longDescription,
    path: `/tools/${tool.slug}`,
    type: "website",
    keywords: [tool.title.toLowerCase(), "free invoice generator", "freelancer tool", "small business tool"]
  });
}

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export default async function ToolPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const tool = tools.find((entry) => entry.slug === slug);

  if (!tool) {
    notFound();
  }

  const [articles, relatedTools] = await Promise.all([
    getAllArticles(),
    Promise.resolve(tools.filter((entry) => entry.slug !== slug).slice(0, 3))
  ]);

  return (
    <InvoiceProvider>
    <ToolPageClient
      title={tool.title}
      slug={tool.slug}
      longDescription={tool.longDescription}
      articles={articles}
      relatedTools={relatedTools}
      benefits={benefits.map((entry) => ({
        title: entry.title,
        description: entry.description,
        icon: entry.icon.displayName ?? 'ShieldCheck',
      }))}
      />
      </InvoiceProvider>
  );
}