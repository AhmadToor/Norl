import ContactForm from "@/components/contact-form";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

export const metadata = buildMetadata({
  title: "Contact Norl | Support and Feedback",
  description:
    "Contact Norl for support, feedback, or partnership ideas about the free invoice generator and upcoming business tools.",
  path: "/contact",
  type: "website"
});

export default function ContactPage() {
  const siteKey = process.env.CLOUDFLARE_SITE_KEY || "";

  return (
    <div className="container py-10 sm:py-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Norl"
        }}
      />
      <article className="mx-auto max-w-[900px] space-y-8">
        <section className="space-y-3 text-center">
          <h1 className="font-heading text-[34px] font-semibold leading-[1.05] tracking-[-0.06em] sm:text-[48px]">
            Contact Us
          </h1>
          <p className="mx-auto max-w-[720px] text-[16px] leading-[1.8] text-muted">
            Have questions, feedback, or suggestions? We&apos;d love to hear from you.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Let&apos;s talk</h2>
            <p className="mt-3 text-[16px] leading-[1.8] text-muted">
              Share a few details and we&apos;ll get back to you as soon as possible.
            </p>
            <div className="mt-6 rounded-[18px] border border-border/80 bg-background/60 p-4">
              <p className="text-[13px] uppercase tracking-[0.2em] text-muted">Response time</p>
              <p className="mt-2 text-[15px] leading-[1.7] text-muted">Typically within 1 to 2 business days.</p>
            </div>
          </section>

          <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
            <ContactForm siteKey={siteKey} />
          </section>
        </div>
      </article>
    </div>
  );
}
