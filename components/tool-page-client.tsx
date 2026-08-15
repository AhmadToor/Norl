'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { DownloadButton } from '@/components/download-button';
import { InvoiceProvider, useInvoice } from '@/lib/invoiceContext';
import type { InvoiceData } from '@/components/invoice-types';
import { defaultInvoiceData } from '@/components/invoice-types';
import type { BlogArticle } from '@/lib/blog';
import { InvoiceFAQ } from '@/lib/content';
import { JsonLd } from '@/components/seo-json-ld';
import {
  ArrowBigUpIcon,
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { InvoicePreviewSkeleton } from './invoice-preview-skeleton';

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="max-w-2xl space-y-2">
      <h2 className="font-heading text-[30px] font-semibold tracking-[-0.05em] text-foreground sm:text-[34px]">
        {title}
      </h2>
      <p className="max-w-xl text-[16px] leading-[1.7] text-muted">{description}</p>
    </div>
  );
}

const InvoiceAppClient = dynamic(
  () => import('@/components/invoice-app').then((m) => m.InvoiceApp),
  { 
    ssr: false,
    loading: () => <InvoicePreviewSkeleton /> 
  }
);

function InvoiceAppClientWrapper({
  data,
  onDataChange,
}: {
  data: InvoiceData;
  onDataChange: (data: InvoiceData) => void;
}) {
  return <InvoiceAppClient initialData={data} onDataChange={onDataChange} />;
}

const WebProposalClient = dynamic(
  () => import('@/lib/toolsLib/webProposal').then((m) => m.ProposalComponent),
  {
    ssr: false,
    loading: () => <div className="p-6">Loading...</div>,
  }
);

interface ToolPageClientProps {
  title: string;
  slug: string;
  longDescription: string;
  articles: BlogArticle[];
  relatedTools: Array<{ title: string; slug: string; description: string }>;
  benefits: Array<{ title: string; description: string; icon: string }>;
}

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  BadgeCheck,
  ArrowRight,
};

export function ToolPageClient({ title, slug, longDescription, articles, relatedTools, benefits }: ToolPageClientProps) {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultInvoiceData);
  const {invoiceRef} = useInvoice();
  return (
      <div className="container py-12 sm:py-14">
        <JsonLd
          schema={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: title,
            applicationCategory: "BusinessApplication",
            operatingSystem: "All",
            url: `${process.env.NEXT_PUBLIC_SITE_URL}/tools/${slug}`,
            description: longDescription,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD"
            }
          }}
        />
        <JsonLd
          schema={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://norl.app/" },
              { "@type": "ListItem", position: 2, name: "Tools", item: "https://norl.app/tools" },
              { "@type": "ListItem", position: 3, name: title, item: `https://norl.app/tools/${slug}` }
            ]
          }}
        />
        <JsonLd
          schema={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: InvoiceFAQ.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer
              }
            }))
          }}
        />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-[14px] font-medium uppercase tracking-[0.24em] text-primary">Free online tool</p>
            <h1 className="font-heading text-[38px] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[52px]">
              {title}
            </h1>
            <p className="max-w-2xl text-[16px] leading-[1.7] text-muted">{longDescription}</p>
            <p className="max-w-2xl text-[15px] leading-[1.7] text-muted">
              {slug === 'web-proposal'
                ? 'Build professional web design and development proposals with clear scope, deliverables, pricing, timelines, and payment terms—all in minutes.'
                : 'Create a polished invoice in minutes, download a professional PDF, and keep your business admin simple with a tool designed for speed and clarity.'}
            </p>
          </div>
          {slug !== 'web-proposal' && (
            <div className="my-auto hidden sm:flex lg:my-0  flex-wrap gap-3 items-center justify-start sm:justify-end">
              <DownloadButton invoiceData={invoiceData} />
            </div>
          )}
        </div>

        <div className="mt-8">
          <section className="rounded-[20px] border border-border bg-card p-4 sm:p-6 shadow-sm">
            {slug === 'web-proposal' ? (
              <WebProposalClient />
            ) : (
              <>
                <InvoiceAppClientWrapper data={invoiceData} onDataChange={setInvoiceData} />
                <div className='mt-3 sm:hidden flex justify-end'>
                  <DownloadButton invoiceData={invoiceData} />
                </div>
              </>
            )}
          </section>
        </div>

        {relatedTools.length > 0 && (
          <div className="mt-8">
            <p className="text-[14px] font-medium uppercase tracking-[0.24em] text-primary">Related tools</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedTools.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/tools/${entry.slug}`}
                  className="rounded-[20px] border border-border bg-card p-5 text-[16px] shadow-sm transition-all hover:-translate-y-1 hover:shadow-soft"
                >
                  <p className="font-semibold text-foreground">{entry.title}</p>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">{entry.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-primary">
                    Explore tool
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
        <button 
          onClick={() => {
            if (invoiceRef.current) {
              invoiceRef.current.scrollIntoView({ 
                behavior: 'smooth',   
                block: 'center',      
                inline: 'nearest'
              });
            }
          }}
          className="fixed md:hidden p-3 border rounded-full bottom-4 right-4 bg-white dark:bg-zinc-900 z-50 cursor-pointer shadow-sm hover:scale-105 active:scale-95 transition-transform"
          aria-label="Scroll to invoice editor"
        >
           <ArrowUp className="h-6 w-6" />
        </button>
        <section className="py-10 sm:py-12 border-t border-border/60">
          <SectionHeading
            title="Why businesses choose Us"
            description="Create beautiful invoices, download professional PDFs, and help customers pay faster with built-in QR payments."
          />

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = iconMap[benefit.icon] ?? ShieldCheck;

              return (
                <div key={benefit.title} className="rounded-[20px] border border-border bg-card p-5 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-[22px] font-semibold tracking-[-0.05em]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-muted">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="py-10 sm:py-12 border-t border-border/60">
          <SectionHeading
            title="Frequently asked questions"
            description="Everything users usually ask before creating their first invoice."
          />

          <div className="mt-8 space-y-4">
            {InvoiceFAQ.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[20px] border border-border bg-card p-6 shadow-sm"
              >
                <h3 className="font-heading text-[22px] font-semibold tracking-[-0.05em]">
                  {faq.question}
                </h3>

                <p className="mt-3 text-[16px] leading-[1.8] text-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10 sm:py-12 border-t border-border/60">
          <SectionHeading
            title="Learn more about invoicing"
            description="Practical guides and tips to help freelancers and small businesses get paid faster."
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
