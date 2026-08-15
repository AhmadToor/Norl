import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, CheckCircle2, ChevronDown, CircleDollarSign, Clock3, FileText, PenLine, Send, ShieldCheck, Sparkles, TriangleAlert } from "lucide-react";
import { tools } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo-json-ld";

export const metadata = buildMetadata({
  title: "Norl | Professional Proposals for Freelancers",
  description:
    "Create polished proposals with scope, pricing, timelines, and deposit terms—then download and share them without signing up.",
  path: "/",
  type: "website",
  keywords: ["proposal generator", "freelance proposal", "deposit terms", "invoice generator"]
});

const latestBlogs = [
  "Best Proposal & Contract Templates for Freelancers",
  "How to Charge 50% Upfront Deposits (And Stop Client Ghosting)",
  "Invoice vs Proposal: When to Use Each in Your Workflow",
  "Scope Creep Explained: How to Protect Your Freelance Projects"
];

const problems = [
  { title: "PDFs get ignored", description: "Clients open them, skim them, and forget to respond." },
  { title: "Scope gets misunderstood", description: "Vague deliverables create endless revisions and awkward conversations." },
  { title: "Payments get delayed", description: "Without clear deposit terms, the next step stays unclear after “I’ll think about it.”" }
];

const proposalFeatures = [
  { icon: FileText, title: "Clear scope", description: "Define deliverables, revisions, and what is not included." },
  { icon: CircleDollarSign, title: "Deposit terms", description: "Make your upfront payment terms impossible to miss." },
  { icon: Clock3, title: "Visible timeline", description: "Set expectations before the project begins." },
  { icon: ShieldCheck, title: "Clear terms", description: "Set expectations for revisions and responsibilities before work starts." }
];

const faqs = [
  ["Is Norl free to use?", "Yes. You can create and share professional proposals with Norl’s free starter tools."],
  ["Does Norl collect deposits today?", "Not yet. Norl helps you state clear deposit terms in your proposal; payment collection and shareable live links are planned for Premium."],
  ["Do I need an account?", "No. You can create and download a proposal directly in your browser without creating a Norl account."],
  ["Can I still create invoices?", "Yes. Norl includes a free invoice generator for billing project work once it is complete."]
];

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="max-w-2xl space-y-2">
      <h2 className="font-heading text-[30px] font-semibold tracking-[-0.05em] text-foreground sm:text-[34px]">
        {title}
      </h2>
      <p className="max-w-xl text-[16px] leading-[1.7] text-muted">{description}</p>
    </div>
  );
};


export default async function HomePage() {
  return (
    <div className="pb-10 sm:pb-12">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Norl Proposal & Contract Suite",
          applicationCategory: "BusinessApplication",
          operatingSystem: "All",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
          },
          description:
            "Free online proposal and invoice tools for freelancers and small businesses."
        }}
      />
      <section className="container  py-8 sm:py-10">
        <div className="grid h-full items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] text-muted shadow-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              Calm business tools for freelancers
            </div>

            <div className="space-y-4">
              <h1 className="max-w-2xl font-heading text-[44px] font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-[52px]">
                Stop Chasing Clients. Send Proposals That Move Projects Forward.
              </h1>
              <p className="max-w-xl text-[17px] leading-[1.7] text-muted">
                Create a professional proposal with scope, pricing, timeline and deposit terms — and
                give your client one clear next step.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tools/web-proposal"
                className="inline-flex items-center justify-center rounded-[20px] bg-primary px-5 py-2.5 text-[16px] font-medium text-white shadow-soft transition-colors duration-200 hover:bg-primaryHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Create Proposal
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center justify-center rounded-[20px] border border-border bg-card px-5 py-2.5 text-[16px] font-medium text-foreground shadow-sm transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Browse Tools
              </Link>
            </div>

            <div className="hidden sm:flex flex-wrap gap-3 text-[14px] text-muted">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                No signup required
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Clear deposit terms
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Download-ready PDF
              </span>
            </div>
          </div>

          <div className="relative hidden lg:block mx-auto w-full max-w-[500px]">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-primary/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[24px] border border-border bg-card p-4 shadow-soft sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white"><FileText className="h-4 w-4" /></div>
                  <div><p className="text-sm font-semibold text-foreground">Website Redesign</p><p className="text-xs text-muted">Client proposal</p></div>
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">Ready to share</span>
              </div>
              <div className="space-y-4 py-5">
                <div className="rounded-2xl bg-surfaceAlt p-4"><p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Prepared for</p><p className="mt-1 font-heading text-lg font-semibold text-foreground">Jordan Miller</p><p className="mt-2 text-sm leading-6 text-muted">Strategy, visual design, and a responsive marketing site.</p></div>
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4"><div className="flex items-center justify-between text-sm"><span className="text-muted">Project total</span><span className="font-semibold text-foreground">$1,000</span></div><div className="my-3 border-t border-primary/15" /><div className="flex items-center justify-between"><span className="font-medium text-primary">50% upfront deposit</span><span className="font-heading text-xl font-semibold text-primary">$500</span></div></div>
                <div className="rounded-2xl border border-border p-4"><div className="flex items-center gap-2 text-sm font-medium text-foreground"><PenLine className="h-4 w-4 text-primary" />Project terms</div><p className="mt-2 text-xs leading-5 text-muted">Work begins after the agreed deposit is received.</p></div>
              </div>
              <div className="rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-white shadow-sm">Download proposal PDF</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card">
        <div className="container py-7 sm:py-8">
          <p className="text-center text-sm font-medium text-muted">Made for freelancers who work across</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 sm:gap-x-10">
            {[{ slug: "fiverr", name: "Fiverr" }, { slug: "freelancer", name: "Freelancer" }, { slug: "upwork", name: "Upwork" }, { slug: "toptal", name: "Toptal" }].map((platform) => (
              <div key={platform.slug} className="flex items-center gap-2 text-[21px] font-semibold tracking-[-0.04em] text-muted/80 transition-colors hover:text-foreground"><Image src={`https://cdn.simpleicons.org/${platform.slug}/6B7280`} alt="" width={28} height={28} unoptimized className="h-6 w-6" /><span>{platform.name}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-10 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">Why Norl</p>
          <h2 className="mt-3 font-heading text-[32px] font-semibold tracking-[-0.05em] text-foreground sm:text-[40px]">The problem isn&apos;t your work. It&apos;s what happens before the work.</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {problems.map(({ title, description }) => <div key={title} className="rounded-[20px] border border-border bg-card p-5 shadow-sm"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-warning/10 text-warning"><TriangleAlert className="h-5 w-5" /></div><h3 className="mt-4 font-heading text-[22px] font-semibold tracking-[-0.05em]">{title}</h3><p className="mt-2 text-[16px] leading-[1.7] text-muted">{description}</p></div>)}
        </div>
        <div className="mx-auto mt-8 max-w-3xl rounded-[20px] border border-primary/20 bg-primary/5 p-6 text-center"><p className="font-heading text-[24px] font-semibold tracking-[-0.05em] text-foreground">Norl turns the essentials into one simple client experience.</p><p className="mt-2 text-[16px] leading-[1.7] text-muted">Create a proposal that helps clients understand the project, the price, the timeline, and the deposit terms before they reply.</p></div>
      </section>

      <section className="border-y border-border/60 bg-surfaceAlt">
        <div className="container py-10 sm:py-16">
          <div className="mx-auto max-w-2xl text-center"><p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">3 simple steps</p><h2 className="mt-3 font-heading text-[32px] font-semibold tracking-[-0.05em] sm:text-[40px]">Create. Share. Get started.</h2><p className="mt-3 text-[16px] leading-[1.7] text-muted">Create a clear proposal, download it instantly, and send your client one professional next step.</p></div>
          <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-3 md:gap-0">
            {[{ icon: FileText, step: "01", title: "Create proposal", description: "Add scope, pricing, timeline, and deposit terms." }, { icon: Send, step: "02", title: "Share it", description: "Download your polished PDF and send it with confidence." }, { icon: CircleDollarSign, step: "03", title: "Get started", description: "Use clear next steps to move the project into action." }].map(({ icon: Icon, step, title, description }, index) => <div key={step} className="relative rounded-[20px] border border-border bg-card p-5 md:rounded-none md:first:rounded-l-[20px] md:last:rounded-r-[20px] md:not(:last-child):border-r-0"><span className="text-xs font-semibold tracking-[0.18em] text-primary">{step}</span><div className="mt-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div><h3 className="mt-4 font-heading text-[22px] font-semibold tracking-[-0.05em]">{title}</h3><p className="mt-2 text-[16px] leading-[1.7] text-muted">{description}</p></div>)}
          </div>
        </div>
      </section>

      <section className="container py-10 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
          <div><p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">Real proposal preview</p><h2 className="mt-3 font-heading text-[32px] font-semibold tracking-[-0.05em] sm:text-[40px]">More clarity before the work begins.</h2><p className="mt-4 text-[16px] leading-[1.7] text-muted">Put the essentials in a calm, easy-to-scan proposal so clients know exactly what they are saying yes to.</p><div className="mt-6 space-y-3">{["Scope, pricing, and timeline in one view", "Clear upfront deposit terms", "A professional PDF ready to download and send"].map((item) => <p key={item} className="flex items-center gap-3 text-[15px] font-medium"><Check className="h-5 w-5 text-primary" />{item}</p>)}</div></div>
          <div className="hidden lg:block rounded-[24px] border border-border bg-surfaceAlt p-4 shadow-soft sm:p-6"><div className="overflow-hidden rounded-2xl border border-border bg-card"><div className="flex items-center justify-between border-b border-border px-5 py-4"><div><p className="font-semibold">Website redesign proposal</p><p className="text-xs text-muted">For Jordan Miller</p></div><span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">Ready to send</span></div><div className="grid gap-3 p-5 sm:grid-cols-2"><div className="rounded-xl bg-surfaceAlt p-4"><p className="text-xs font-semibold uppercase tracking-[.15em] text-muted">Scope</p><p className="mt-2 text-sm font-medium">Strategy, design & development</p></div><div className="rounded-xl bg-surfaceAlt p-4"><p className="text-xs font-semibold uppercase tracking-[.15em] text-muted">Timeline</p><p className="mt-2 text-sm font-medium">4 weeks to launch</p></div><div className="sm:col-span-2 rounded-xl border border-primary/20 bg-primary/5 p-4"><div className="flex items-center justify-between text-sm"><span className="text-muted">$1,000 project total</span><span className="font-heading text-xl font-semibold text-primary">$500 deposit terms</span></div><div className="mt-3 rounded-lg bg-primary py-2.5 text-center text-sm font-semibold text-white">Download proposal PDF</div></div></div></div></div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card"><div className="container py-10 sm:py-16"><SectionHeading title="Proposal features that keep projects moving" description="Every detail is designed to remove uncertainty for you and your client." /><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{proposalFeatures.map(({ icon: Icon, title, description }) => <div key={title} className="rounded-[20px] border border-border bg-surfaceAlt p-5"><Icon className="h-5 w-5 text-primary" /><h3 className="mt-4 font-heading text-[20px] font-semibold tracking-[-0.05em]">{title}</h3><p className="mt-2 text-[15px] leading-[1.7] text-muted">{description}</p></div>)}</div></div></section>

      <section className="container py-10 sm:py-16"><div className="mx-auto max-w-2xl text-center"><p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">Simple pricing</p><h2 className="mt-3 font-heading text-[32px] font-semibold tracking-[-0.05em] sm:text-[40px]">Start free. Upgrade when you need more.</h2></div><div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-2"><div className="rounded-[20px] border border-border bg-card p-6 shadow-sm"><p className="text-sm font-medium text-muted">Free</p><p className="mt-2 font-heading text-4xl font-semibold">$0<span className="text-base font-normal text-muted"> / forever</span></p><p className="mt-3 text-[15px] leading-[1.7] text-muted">Everything you need to create and send your first professional proposal.</p><ul className="mt-6 space-y-3 text-sm">{["Proposal builder", "Scope, pricing & timeline", "Downloadable proposal PDFs", "Free invoice generator"].map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-primary" />{item}</li>)}</ul><Link href="/tools/web-proposal" className="mt-7 inline-flex w-full justify-center rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:border-primary hover:text-primary">Create free proposal</Link></div><div className="rounded-[20px] border border-primary bg-primary p-6 text-white shadow-soft"><div className="flex items-center justify-between"><p className="text-sm font-medium text-white/80">Premium</p><span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium">Coming soon</span></div><p className="mt-2 font-heading text-4xl font-semibold">$12<span className="text-base font-normal text-white/75"> / month</span></p><p className="mt-3 text-[15px] leading-[1.7] text-white/80">The future home for the full proposal-to-payment workflow.</p><ul className="mt-6 space-y-3 text-sm">{["Everything in Free", "Custom branding", "Planned: shareable live links", "Planned: deposit collection & tracking"].map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 shrink-0" />{item}</li>)}</ul><button type="button" className="mt-7 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-primary">Join the waitlist</button></div></div></section>

      

      <section className="container py-10 sm:py-12 border-t border-border/60">
        <SectionHeading
          title="Tools"
          description="Our focused tools for the core document work most freelancers need."
        />

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {tools.map((tool, index) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className={`group flex h-full flex-col rounded-[20px] border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${index === 0 ? "border-primary bg-primary/5 p-6 ring-1 ring-primary/15" : "border-border"}`}
            >
              {/* {index === 0 && <span className="w-fit rounded-full bg-primary px-2.5 mb-4 ml-auto py-1 text-xs font-semibold text-white">Featured</span>} */}
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                {(() => {
                  const Icon = typeof tool.icon === "string" ? FileText : tool.icon;
                  return <Icon className="h-5 w-5" aria-hidden="true" />;
                })()}
              </div>
              <h3 className="mt-4 font-heading text-[22px] font-semibold leading-tight tracking-[-0.05em]">
                {tool.title}
              </h3>
              <p className="mt-2 flex-1 text-[16px] leading-[1.7] text-muted">{tool.description}</p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="text-[13px] font-medium text-primary">{tool.highlight}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
<section className="border-y border-border/60 bg-surfaceAlt"><div className="container py-10 sm:py-16"><div className="mx-auto max-w-2xl text-center"><p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">FAQ</p><h2 className="mt-3 font-heading text-[32px] font-semibold tracking-[-0.05em] sm:text-[40px]">Questions, answered simply.</h2></div><div className="mx-auto mt-8 max-w-3xl space-y-3">{faqs.map(([question, answer]) => <details key={question} className="group rounded-2xl border border-border bg-card px-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-medium"><span>{question}</span><ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><p className="pb-5 text-[15px] leading-[1.7] text-muted">{answer}</p></details>)}</div></div></section>
      <section className="container py-10 sm:py-12 border-t border-border/60">
        <SectionHeading
          title="Latest blogs"
          description="Short, useful articles that support search visibility and user confidence."
        />

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {latestBlogs.map((title) => {
            const article = { title, category: "Freelance business", excerpt: "Practical guidance for clearer client agreements, confident pricing, and smoother projects.", author: "Norl Team", date: "August 2026", readTime: "5 min read" };
            return (
              <Link
                key={article.title}
                href="/blog"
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
            );
          })}
        </div>
      </section>
    </div>
  );
}
