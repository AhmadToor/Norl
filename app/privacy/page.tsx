import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

export const metadata = buildMetadata({
  title: "Privacy Policy | Norl",
  description: "Review Norl’s privacy policy and learn how your information is handled when using the website and tools.",
  path: "/privacy",
  type: "website"
});

export default function PrivacyPage() {
  return (
    <div className="container py-10 sm:py-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "PrivacyPolicy",
          name: "Norl Privacy Policy"
        }}
      />
      <article className="mx-auto max-w-[780px] space-y-8">
        <section className="space-y-3">
          <h1 className="font-heading text-[32px] font-semibold leading-[1.05] tracking-[-0.06em]">
            Privacy Policy
          </h1>
          <p className="text-[14px] uppercase tracking-[0.2em] text-muted">Last Updated: June 2026</p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Introduction</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Norl respects your privacy and is committed to protecting your personal information.
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            This Privacy Policy explains how we collect, use, and safeguard information when you use our website and services.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Information We Collect</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            We may collect:
          </p>
          <ul className="mt-4 space-y-2 text-[16px] leading-[1.8] text-muted">
            <li>• Information you voluntarily submit through contact forms.</li>
            <li>• Anonymous analytics data, such as browser type and page visits.</li>
            <li>• Technical information necessary to improve our services.</li>
          </ul>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">How We Use Information</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            We use collected information to:
          </p>
          <ul className="mt-4 space-y-2 text-[16px] leading-[1.8] text-muted">
            <li>• Provide and improve our services.</li>
            <li>• Respond to inquiries and support requests.</li>
            <li>• Analyze website performance and user experience.</li>
            <li>• Maintain website security.</li>
          </ul>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Third-Party Services</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            Norl may use third-party providers such as analytics providers, hosting platforms, and payment processors (if applicable in the future).
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            These providers may process information according to their own privacy policies.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Data Security</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            We take reasonable measures to protect user information, but no method of online transmission or storage is completely secure.
          </p>
        </section>

        <section className="rounded-[24px] border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-[22px] font-semibold tracking-[-0.04em]">Changes</h2>
          <p className="mt-3 text-[16px] leading-[1.8] text-muted">
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.
          </p>
        </section>
      </article>
    </div>
  );
}
