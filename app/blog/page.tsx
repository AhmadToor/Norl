import Link from "next/link";
import { getAllArticles, type BlogArticle } from "@/lib/blog";
import { JsonLd } from "@/components/seo-json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog | Norl",
  description:
    "Read practical guides on invoicing, client communication, and professional business workflows to help your business run smoothly.",
  path: "/blog",
  type: "website",
  keywords: ["invoicing tips", "small business blog", "freelancer guides", "invoice best practices"]
});

export default async function BlogIndexPage() {
  const articles = await getAllArticles();

  return (
    <div className="container py-10 sm:py-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Norl Blog",
          description: "Practical content for freelancers and small businesses on invoices, business workflows, and professional communication."
        }}
      />
      <div className="text-center space-y-3 mt-6">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[50px]">
          Articles
        </h1>
        <p className=" text-[16px] leading-[1.7] text-muted">
          Clear, short reading for freelancers and small businesses who want practical guidance.
        </p>
      </div>

      <div className="md:mt-16 mt-10 grid gap-4">
        {articles.map((article: BlogArticle) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="rounded-[20px] border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-soft"
          >
            <div className="flex flex-wrap items-center gap-3 text-[13px] uppercase tracking-[0.2em] text-primary">
              <span>{article.category}</span>
              <span className="text-border">|</span>
              <span>{article.readTime}</span>
            </div>
            <h2 className="mt-3 font-heading text-[24px] font-semibold tracking-[-0.05em]">
              {article.title}
            </h2>
            <p className="mt-2 max-w-3xl text-[16px] leading-[1.7] text-muted">{article.excerpt}</p>
            <div className="mt-5 flex items-center justify-between gap-4 text-[13px] text-muted">
              <div>
                <p className="font-medium text-foreground">{article.author}</p>
                <p>{article.date}</p>
              </div>
              <span className="text-primary">Read article</span>
            </div>
          </Link>
        ))}

      </div>
    </div>
  );
}
