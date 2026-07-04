import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

export const metadata = buildMetadata({
  title: "Terms of Service | Norl",
  description: "Read Norl’s terms of service for using the free invoice generator and related business tools.",
  path: "/terms",
  type: "website"
});

export default function TermsPage() {
  return (
    <div className="container py-10 sm:py-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "TermsOfService",
          name: "Norl Terms of Service"
        }}
      />
      <article className="mx-auto max-w-[780px] space-y-8">
        <section className="space-y-3">
          <h1 className="font-heading text-[32px] font-semibold leading-[1.05] tracking-[-0.06em]">
            Terms of Service
          </h1>
          <p className="text-[14px] uppercase tracking-[0.2em] text-muted">Last Updated: June 2026</p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Acceptance</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            By using Norl, you agree to these Terms of Service.
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            If you do not agree with these terms, please do not use our website or services.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Use of Services</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Users agree to use Norl lawfully and responsibly.
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            You may not use our services for fraudulent, illegal, or harmful activities.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Accuracy</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Norl provides tools to assist users in generating business documents and calculations.
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Users remain responsible for verifying the accuracy of all information before using or sharing generated documents.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Intellectual Property</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            All content, branding, and software on Norl remain the property of Norl unless otherwise stated.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Limitation of Liability</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Norl is provided on an &quot;as is&quot; basis without warranties of any kind.
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            We are not responsible for losses, damages, or business decisions resulting from the use of our services.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Changes</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            We may modify these Terms of Service at any time. Continued use of the website constitutes acceptance of any updated terms.
          </p>
        </section>
      </article>
    </div>
  );
}
