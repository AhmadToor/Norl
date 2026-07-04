import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { JsonLd } from "@/components/seo-json-ld";
import { getArticleBySlug, getAllArticles, type BlogArticle } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return buildMetadata({
      title: "Article Not Found | Norl",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`
    });
  }

  return buildMetadata({
    title: `${article.title} | Norl`,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    type: "article",
    keywords: [article.category, article.title, "Norl blog", "invoice tips"]
  });
}

export default async function BlogPostPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = (await getAllArticles()).filter((entry) => entry.slug !== article.slug).slice(0, 2);

  const headings = article.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace(/^##\s*/, "").trim());

  return (
    <div className="container py-10 sm:py-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          author: {
            "@type": "Person",
            name: article.author
          },
          datePublished: article.date,
          dateModified: article.date,
          mainEntityOfPage: `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${article.slug}`,
          articleSection: article.category,
          keywords: [article.category, "invoice guidance", "small business tools"],
          publisher: {
            "@type": "Organization",
            name: "Norl",
            logo: `${process.env.NEXT_PUBLIC_SITE_URL}/logo.png`
          }
        }}
      />
      <article className="mx-auto max-w-[680px]">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-[13px] uppercase tracking-[0.2em] text-primary">
            <span>{article.category}</span>
            <span className="text-border">|</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-heading text-[42px] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[44px]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[16px] text-muted">
            <span>{article.author}</span>
            <span className="text-slate-500">•</span>
            <span>{article.date}</span>
          </div>

          {headings.length > 0 && (
            <nav aria-label="Article sections" className="mt-6 rounded-[20px] border border-border bg-card p-5 shadow-sm">
              <p className="text-[13px] font-medium uppercase tracking-[0.24em] text-primary">Table of contents</p>
              <ul className="mt-3 space-y-2 text-[15px] text-muted">
                {headings.map((heading) => (
                  <li key={heading}>
                    <a className="transition-colors hover:text-foreground" href={`#${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                      {heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="mt-6 space-y-6 text-[16px] leading-[1.7] text-muted">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ node, ...props }) => (
                  <h1 className="font-heading text-[22px] font-semibold tracking-[-0.05em] text-foreground mt-10 mb-6" {...props} />
                ),
                h2: ({ node, ...props }) => (
                  <h2 className="font-heading text-[22px] font-semibold tracking-[-0.05em] text-foreground mt-10 mb-4" {...props} />
                ),
                h3: ({ node, ...props }) => (
                  <h3 className="font-heading text-[22px] font-semibold tracking-[-0.05em] text-foreground mt-8 mb-4" {...props} />
                ),
                p: ({ node, ...props }) => <p className="my-4 text-[17px] leading-[1.8] text-muted" {...props} />,
                a: ({ node, ...props }) => (
                  <a className="text-primary underline-offset-4 hover:underline" {...props} />
                ),
                ul: ({ node, ...props }) => <ul className="ml-5 list-disc space-y-2" {...props} />,
                ol: ({ node, ...props }) => <ol className="ml-5 list-decimal space-y-2" {...props} />,
                li: ({ node, ...props }) => <li className="mt-2" {...props} />,
                strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
                em: ({ node, ...props }) => <em className="not-italic text-foreground" {...props} />
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>
        </div>

        <aside className="mt-6 rounded-[20px] border border-border bg-primary/5 p-5">
          <p className="text-[13px] uppercase tracking-[0.22em] text-muted">Related Tools</p>
          <h3 className="mt-2 font-heading text-[22px] font-semibold tracking-[-0.05em]">
            Try the invoice generator next
          </h3>
          <p className="mt-2 text-[16px] leading-[1.7] text-muted">
            Build a clean invoice in minutes, then export a PDF that feels consistent and professional.
          </p>
          <Link
            href="/tools/free-invoice-generator"
            className="mt-6 inline-flex items-center rounded-[20px] bg-primary px-5 py-3 text-[16px] font-medium text-white shadow-soft transition-colors hover:bg-primaryHover"
          >
            Create Invoice
          </Link>
        </aside>

        <div className="mt-6">
          <p className="text-[13px] font-medium uppercase tracking-[0.24em] text-primary">
            Related articles
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {relatedArticles.map((related: BlogArticle) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="rounded-[20px] border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-soft"
              >
                <p className="text-[13px] uppercase tracking-[0.2em] text-muted">{related.category}</p>
                <h3 className="mt-3 font-heading text-[22px] font-semibold tracking-[-0.05em]">
                  {related.title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.7] text-muted">{related.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
