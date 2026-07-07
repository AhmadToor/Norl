import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

export const metadata = buildMetadata({
  title: "About Norl | Free Business Tool Builder",
  description:
    "Learn how Norl creates clear, accessible, and professional business tools for freelancers and small business owners.",
  path: "/about",
  type: "website"
});

export default function AboutPage() {
  return (
    <div className="container py-10 sm:py-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Norl",
          description:
            "Norl helps freelancers and small businesses create professional invoices and business documents with simple, accessible tools."
        }}
      />
      <article className="mx-auto max-w-[900px] space-y-8">
        <section className="space-y-4 text-center my-6 mb-8">
          <h1 className="font-heading text-[34px] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[40px]">
            About Norl
          </h1>
        <p className="mx-auto max-w-[760px] text-[16px] leading-[1.8] text-muted">
  Norl is building a modern suite of business tools that help freelancers,
  startups, agencies, and small businesses create professional documents,
  simplify everyday work, and spend more time growing their business instead
  of managing paperwork.
</p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8 ">
          <h2 className="font-heading text-[24px] font-semibold tracking-[-0.05em]">Our Mission</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            We believe that powerful business tools should be simple, affordable, and accessible to everyone.
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Norl was created to help freelancers, agencies, and small businesses generate invoices, quotations, and other essential business documents without complicated software or expensive subscriptions.
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Our goal is to build reliable tools that save time, reduce administrative work, and allow businesses to focus on serving their customers.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
  <h2 className="font-heading text-[24px] font-semibold tracking-[-0.05em]">
    Why Norl Exists
  </h2>

  <p className="mt-3 text-[16px] leading-[1.8] text-muted">
    Running a business often means juggling invoices, quotes, receipts,
    documents, calculations, and administrative work across multiple tools.
    Many existing solutions are expensive, overly complicated, or require
    subscriptions before users can accomplish simple tasks.
  </p>

  <p className="mt-3 text-[16px] leading-[1.8] text-muted">
    Norl exists to remove that friction. We believe creating professional
    business documents should be fast, intuitive, and accessible to everyone,
    whether you&apos;re a freelancer sending your first invoice or a growing
    business managing hundreds of clients.
  </p>
</section>

<section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
  <h2 className="font-heading text-[24px] font-semibold tracking-[-0.05em]">
    What We Build
  </h2>

  <p className="mt-3 text-[16px] leading-[1.8] text-muted">
    Norl is starting with professional invoicing, but our vision extends far
    beyond a single tool.
  </p>

  <div className="mt-6 grid gap-3 sm:grid-cols-2">
    <div className="rounded-xl border border-border p-4">
      <h3 className="font-semibold">Available Today</h3>
      <ul className="mt-2 space-y-2 text-muted">
        <li>• Professional Invoice Generator</li>
        <li>• PDF Export</li>
        <li>• Multiple Invoice Templates</li>
        <li>• QR Payment Support</li>
        <li>• Business Branding</li>
      </ul>
    </div>

    <div className="rounded-xl border border-border p-4">
      <h3 className="font-semibold">Coming Next</h3>
      <ul className="mt-2 space-y-2 text-muted">
        <li>• Quotes & Estimates</li>
        <li>• Receipts</li>
        <li>• Purchase Orders</li>
        <li>• Business Calculators</li>
        <li>• Client Management</li>
      </ul>
    </div>
  </div>
</section>

<section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
  <h2 className="font-heading text-[24px] font-semibold tracking-[-0.05em]">
    Our Vision
  </h2>

  <p className="mt-3 text-[16px] leading-[1.8] text-muted">
    We are building Norl one carefully designed tool at a time.
  </p>

  <div className="mt-6 space-y-4">

    <div>
      <span className="font-semibold">Today</span>
      <p className="text-muted">
        Professional invoicing made simple.
      </p>
    </div>

    <div>
      <span className="font-semibold">Next</span>
      <p className="text-muted">
        Quotes, receipts, purchase orders, and business calculators.
      </p>
    </div>

    <div>
      <span className="font-semibold">Future</span>
      <p className="text-muted">
        A complete workspace where small businesses can manage essential
        documents and workflows from one place.
      </p>
    </div>

  </div>
</section>

<section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
  <h2 className="font-heading text-[24px] font-semibold tracking-[-0.05em]">
    Why Businesses Choose Norl
  </h2>

  <ul className="mt-5 space-y-3 text-[16px] leading-[1.8] text-muted">
    <li>✓ Clean and professional designs</li>
    <li>✓ Fast document creation</li>
    <li>✓ No unnecessary complexity</li>
    <li>✓ Mobile-friendly experience</li>
    <li>✓ Built with accessibility in mind</li>
    <li>✓ Continuously improving through user feedback</li>
  </ul>
</section>

       <section className="rounded-[24px] border border-border bg-card p-6 text-center shadow-sm sm:p-8">

  <h2 className="font-heading text-[26px] font-semibold">
    We&apos;re Just Getting Started
  </h2>

  <p className="mt-4 text-[16px] leading-[1.8] text-muted">
    Every feature we build is guided by one goal: helping businesses spend
    less time on administration and more time doing meaningful work.
  </p>

  <p className="mt-4 text-[16px] leading-[1.8] text-muted">
    Thank you for being part of Norl&apos;s journey. We&apos;re excited to continue
    building tools that make running a business simpler, faster, and more
    enjoyable for everyone.
  </p>

</section>
      </article>
    </div>
  );
}
