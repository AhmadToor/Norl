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
          <h1 className="font-heading text-[24px] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[40px]">
            About Norl
          </h1>
          <p className="mx-auto max-w-[760px] text-[16px] leading-[1.8] text-muted">
            Simple business tools built to help freelancers and small businesses create professional documents and manage their workflow more efficiently.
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
          <h2 className="font-heading text-[24px] font-semibold tracking-[-0.05em]">What We Build</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Norl provides practical tools for everyday business operations, including:
          </p>
          <ul className="mt-4 space-y-2 text-[16px] leading-[1.8] text-muted">
            <li>• Invoice generation</li>
            <li>• Quote and estimate creation</li>
            <li>• Business calculators</li>
            <li>• Professional document templates</li>
            <li>• Workflow tools for freelancers and service businesses</li>
          </ul>
          <p className="mt-4 text-[16px] leading-[1.8] text-muted">
            We continuously improve our products based on real user needs and feedback.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[20px] border border-border bg-card p-5 shadow-sm">
            <h3 className="font-heading text-[24px] font-semibold tracking-[-0.04em]">Simplicity</h3>
            <p className="mt-2 text-[16px] leading-[1.7] text-muted">
              We believe software should be easy to use without unnecessary complexity.
            </p>
          </div>
          <div className="rounded-[20px] border border-border bg-card p-5 shadow-sm">
            <h3 className="font-heading text-[24px] font-semibold tracking-[-0.04em]">Trust</h3>
            <p className="mt-2 text-[16px] leading-[1.7] text-muted">
              We build tools that prioritize transparency, reliability, and user privacy.
            </p>
          </div>
          <div className="rounded-[20px] border border-border bg-card p-5 shadow-sm">
            <h3 className="font-heading text-[24px] font-semibold tracking-[-0.04em]">Accessibility</h3>
            <p className="mt-2 text-[16px] leading-[1.7] text-muted">
              Professional business tools should be available to businesses of all sizes.
            </p>
          </div>
          <div className="rounded-[20px] border border-border bg-card p-5 shadow-sm">
            <h3 className="font-heading text-[24px] font-semibold tracking-[-0.04em]">Continuous Improvement</h3>
            <p className="mt-2 text-[16px] leading-[1.7] text-muted">
              We continuously improve our products to better serve our users.
            </p>
          </div>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 text-center shadow-sm sm:p-8">
          <p className="text-[16px] leading-[1.8] text-muted">
            Thank you for being part of the Norl community.
          </p>
          <p className="mt-2 text-[16px] leading-[1.8] text-muted">
            We&apos;re committed to building tools that help businesses work smarter and grow with confidence.
          </p>
        </section>
      </article>
    </div>
  );
}
