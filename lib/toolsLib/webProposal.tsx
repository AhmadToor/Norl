'use client';

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  FileText,
  Globe,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Maximize2,
  Minus,
  Phone,
  Plus,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  X
} from 'lucide-react';

type Item = { id: string; name: string; description: string; qty: number; rate: number };
type Milestone = { id: string; name: string; timing: string };
type ProposalData = {
  businessName: string; email: string; phone: string; website: string; address: string; logoUrl: string;
  clientName: string; clientCompany: string; clientEmail: string; clientPhone: string; clientAddress: string;
  title: string; description: string; goals: string[]; deliverables: string[]; exclusions: string[];
  startDate: string; duration: string; completionDate: string; milestones: Milestone[];
  items: Item[]; taxRate: number; discountRate: number; additionalCharge: number;
  depositPercent: number; customDeposit: number; paymentSchedule: string; revisions: string; responsibilities: string; terms: string;
};

const deliverableOptions = [
  'Website strategy', 'UI/UX design', 'Homepage', 'About page', 'Services page', 
  'Contact page', 'Blog', 'CMS integration', 'E-commerce', 'Payment integration', 
  'Responsive design', 'SEO setup', 'Analytics setup', 'Domain/hosting setup', 
  'Deployment', 'Maintenance'
];

const uid = () => Math.random().toString(36).slice(2, 9);

const defaultData: ProposalData = {
  businessName: 'Norl Studio', 
  email: 'hello@norl.app', 
  phone: '+1 (555) 019-2834', 
  website: 'www.norl.app', 
  address: 'San Francisco, CA', 
  logoUrl: '',
  clientName: 'Jordan Lee', 
  clientCompany: 'Acme Corporation', 
  clientEmail: 'jordan@acmecorp.com', 
  clientPhone: '+1 (555) 012-3456', 
  clientAddress: '123 Business St, New York, NY 10001',
  title: 'Website Redesign', 
  description: 'A modern, high-performing website that clearly communicates your offer, enhances brand perception, and increases visitor conversions.',
  goals: ['Improve mobile responsiveness', 'Increase lead inquiries by 25%', 'Modernize visual brand presence'],
  deliverables: ['UI/UX design', 'Homepage', 'Services page', 'Contact page', 'Responsive design', 'SEO setup'],
  exclusions: ['Domain and hosting fees', 'Paid third-party API subscriptions', 'Copywriting & media creation'],
  startDate: '', 
  duration: '4 Weeks', 
  completionDate: '',
  milestones: [
    { id: uid(), name: 'Discovery & Strategy', timing: 'Week 1' },
    { id: uid(), name: 'UI/UX Design Phase', timing: 'Week 2' },
    { id: uid(), name: 'Full-Stack Development', timing: 'Weeks 3–4' },
    { id: uid(), name: 'Testing, Revisions & Launch', timing: 'Week 5' }
  ],
  items: [
    { id: uid(), name: 'UI/UX Web Design', description: 'Custom responsive design system & layouts', qty: 1, rate: 800 },
    { id: uid(), name: 'Full-Stack Web Build', description: 'Next.js & Tailwind CSS high-speed development', qty: 1, rate: 1500 },
    { id: uid(), name: 'Technical SEO & Analytics', description: 'On-page tags, site indexing & event tracking', qty: 1, rate: 300 }
  ],
  taxRate: 0, 
  discountRate: 0, 
  additionalCharge: 0, 
  depositPercent: 50, 
  customDeposit: 0,
  paymentSchedule: '50% deposit required prior to project kickoff. Remaining 50% balance due upon final deployment.',
  revisions: 'Up to two (2) rounds of revisions are included during the design and staging phases.',
  responsibilities: 'Client agrees to provide all text content, media assets, and feedback within 3 business days per milestone.',
  terms: 'Scope: Work outside agreed deliverables requires a change order.\n\nOwnership: Final code and design IP transfers to client upon full payment completion.'
};

const currency = (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const totals = (data: ProposalData) => {
  const subtotal = data.items.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const discount = subtotal * (data.discountRate / 100);
  const tax = (subtotal - discount) * (data.taxRate / 100);
  const total = subtotal - discount + tax + data.additionalCharge;
  return { 
    subtotal, 
    discount, 
    tax, 
    total, 
    deposit: data.customDeposit > 0 ? Math.min(data.customDeposit, total) : total * (data.depositPercent / 100) 
  };
};

// PERMANENT LIGHT THEME PROPOSAL DOCUMENT (Print/Export Ready)
function ProposalDocument({ data }: { data: ProposalData }) {
  const value = totals(data);
  const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const client = data.clientCompany || data.clientName;
  const validUntil = new Date(Date.now() + 30 * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const IconHeading = ({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) => (
    <div className="mb-3 flex items-center gap-2">
      <span className="rounded-md p-1.5 bg-indigo-50 text-indigo-600">
        <Icon className="h-4 w-4" />
      </span>
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">{children}</h3>
    </div>
  );

  const contact = (Icon: React.ElementType, text: string) => 
    text ? <p className="flex items-start gap-1.5"><Icon className="mt-0.5 h-3 w-3 shrink-0 text-indigo-500" /><span>{text}</span></p> : null;

  return (
    <article 
      id="proposal-document" 
      className="w-[920px] bg-white text-slate-700 border border-slate-200 shadow-2xl rounded-2xl overflow-hidden font-sans text-left text-xs leading-relaxed"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-4 border-b border-slate-100 px-10 py-7">
        <div className="flex items-center gap-3">
          {data.logoUrl ? (
            <img src={data.logoUrl} alt="Business logo" className="h-12 w-12 rounded-xl object-contain" />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-black text-white shadow-md">
              {data.businessName[0] || 'N'}
            </span>
          )}
          <div>
            <h1 className="text-xl font-bold leading-tight text-slate-900">{data.businessName}</h1>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Web Designer & Developer</p>
          </div>
        </div>
        <div className="rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-2 flex items-center gap-2 text-indigo-900">
          <span className="text-xs font-bold tracking-wider text-indigo-500">PROPOSAL</span>
          <span className="text-sm font-extrabold">#{new Date().getFullYear()}-{String(Date.now()).slice(-4)}</span>
        </div>
      </header>

      {/* Main Body */}
      <main className="grid grid-cols-2 gap-8 px-10 py-8">
        {/* Left Column */}
        <div className="space-y-7">
          <section>
            <h2 className="text-2xl font-black leading-tight uppercase text-slate-900">{data.title || 'WEB DESIGN & DEVELOPMENT'}</h2>
            <h2 className="text-3xl font-black tracking-tight text-indigo-500 uppercase">PROPOSAL</h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Thank you for considering this proposal. I am excited about the opportunity to partner with you and build a fast, modern, high-converting digital experience.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-4">
            <IconHeading icon={Calendar}>PROJECT OVERVIEW</IconHeading>
            <p className="text-xs leading-relaxed text-slate-500">{data.description || 'Project overview and scope statement.'}</p>
          </section>

          {data.goals.filter(Boolean).length > 0 && (
            <section className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 space-y-2 text-indigo-900">
              <p className="text-[11px] font-bold tracking-wider uppercase">PROJECT GOALS</p>
              <ul className="space-y-1.5">
                {data.goals.filter(Boolean).map((goal, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white">✓</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <IconHeading icon={Layers}>DELIVERABLES</IconHeading>
            <div className="grid grid-cols-2 gap-x-2 gap-y-2">
              {data.deliverables.filter(Boolean).map((del, i) => (
                <div key={i} className="flex items-center gap-1.5 text-slate-700">
                  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white">✓</span>
                  <span className="text-[11px] font-medium">{del}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <IconHeading icon={Clock}>PROJECT TIMELINE</IconHeading>
            <div className="space-y-3.5 border-l-2 border-indigo-200 pl-4 my-2">
              {data.milestones.map((m) => (
                <div key={m.id} className="relative flex items-center justify-between gap-3 text-xs">
                  <span className="absolute -left-[21px] h-2.5 w-2.5 rounded-full border-2 border-white bg-indigo-600 ring-2 ring-indigo-100" />
                  <div>
                    <b className="text-slate-900">{m.name}</b>
                    <p className="text-[10px] text-slate-400">Milestone Phase</p>
                  </div>
                  <b className="whitespace-nowrap text-slate-700">{m.timing}</b>
                </div>
              ))}
            </div>
          </section>

          <section>
            <IconHeading icon={DollarSign}>INVESTMENT</IconHeading>
            <div className="overflow-hidden rounded-xl border border-slate-100">
              <table className="w-full text-xs text-left">
                <thead className="bg-indigo-600 text-[11px] text-white font-semibold">
                  <tr>
                    <th className="p-2.5">DESCRIPTION</th>
                    <th className="p-2.5 text-right">AMOUNT (USD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.items.map(item => (
                    <tr key={item.id}>
                      <td className="p-2.5 font-medium">{item.name}</td>
                      <td className="p-2.5 text-right font-semibold text-slate-900">{currency(item.qty * item.rate)}</td>
                    </tr>
                  ))}
                  <tr className="font-bold bg-slate-100/60 text-slate-900">
                    <td className="p-2.5">Subtotal</td>
                    <td className="p-2.5 text-right">{currency(value.subtotal)}</td>
                  </tr>
                  {value.discount > 0 && (
                    <tr className="font-medium text-indigo-500">
                      <td className="p-2.5">Discount</td>
                      <td className="p-2.5 text-right">– {currency(value.discount)}</td>
                    </tr>
                  )}
                  <tr className="font-bold border-t bg-indigo-50 text-indigo-900 border-indigo-100">
                    <td className="p-3 uppercase">TOTAL INVESTMENT</td>
                    <td className="p-3 text-right text-sm">{currency(value.total)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <section className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
              <span className="flex items-center gap-1.5 font-medium text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-indigo-500" /> Proposal Date
              </span>
              <b className="text-slate-900">{date}</b>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
              <span className="flex items-center gap-1.5 font-medium text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-indigo-500" /> Valid Until
              </span>
              <b className="text-slate-900">{validUntil}</b>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1.5 font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5 text-indigo-500" /> Estimated Duration
              </span>
              <b className="text-slate-900">{data.duration || 'To be confirmed'}</b>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-4 text-[11px]">
            <div className="space-y-1.5">
              <p className="text-[10px] font-bold tracking-wider text-indigo-500 uppercase">PREPARED FOR</p>
              <h4 className="text-sm font-bold text-slate-900">{client}</h4>
              <div className="space-y-1 text-slate-500">
                {contact(User, data.clientName)}
                {contact(Mail, data.clientEmail)}
                {contact(Phone, data.clientPhone)}
                {contact(MapPin, data.clientAddress)}
              </div>
            </div>

            <div className="space-y-1.5 border-l border-slate-100 pl-4">
              <p className="text-[10px] font-bold tracking-wider text-indigo-500 uppercase">PREPARED BY</p>
              <h4 className="text-sm font-bold text-slate-900">{data.businessName}</h4>
              <div className="space-y-1 text-slate-500">
                {contact(Mail, data.email)}
                {contact(Phone, data.phone)}
                {contact(Globe, data.website)}
                {contact(MapPin, data.address)}
              </div>
            </div>
          </section>

          <section className="border-t border-slate-100 pt-4 space-y-3">
            <IconHeading icon={Briefcase}>SCOPE OF WORK</IconHeading>
            
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3.5 space-y-1.5">
              <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                <CheckCircle2 className="h-4 w-4" /> INCLUDED
              </p>
              <ul className="list-disc list-inside text-[11px] space-y-0.5 text-slate-600">
                {data.deliverables.filter(Boolean).map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-3.5 space-y-1.5">
              <p className="flex items-center gap-1.5 text-xs font-bold text-rose-500">
                <X className="h-4 w-4" /> NOT INCLUDED
              </p>
              <ul className="list-disc list-inside text-[11px] space-y-0.5 text-slate-600">
                {data.exclusions.filter(Boolean).map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </section>

          <section>
            <IconHeading icon={FileText}>PAYMENT TERMS</IconHeading>
            <div className="overflow-hidden rounded-xl border border-slate-100 text-xs">
              <div className="flex justify-between p-2.5 border-b border-slate-100 font-medium text-slate-600">
                <span>Project total</span>
                <b className="text-slate-900">{currency(value.total)}</b>
              </div>
              <div className="flex justify-between p-2.5 border-b border-slate-100 font-medium text-slate-600">
                <span>Deposit ({data.customDeposit > 0 ? 'Custom' : `${data.depositPercent}%`})</span>
                <b className="text-slate-900">{currency(value.deposit)}</b>
              </div>
              <div className="flex justify-between p-2.5 font-medium text-slate-600">
                <span>Remaining balance</span>
                <b className="text-slate-900">{currency(value.total - value.deposit)}</b>
              </div>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-slate-500">{data.paymentSchedule}</p>
          </section>

          <section>
            <IconHeading icon={ShieldCheck}>REVISION POLICY</IconHeading>
            <p className="text-[11px] leading-relaxed text-slate-500">{data.revisions}</p>
          </section>

          <section className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Rocket className="h-4 w-4 text-indigo-500" />
              <h4 className="text-xs font-bold tracking-wider text-indigo-500">NEXT STEPS</h4>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              If you’re happy with this proposal, accept the scope and pay the deposit of <b>{currency(value.deposit)}</b> to kick off the project.
            </p>
            <div className="rounded-lg bg-indigo-600 hover:bg-indigo-700 py-2.5 text-center text-xs font-bold text-white shadow-sm cursor-pointer">
              Accept Proposal & Pay Deposit
            </div>
          </section>
        </div>
      </main>

      <footer className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-10 py-3.5 text-[11px] text-slate-500">
        <span>{data.email}</span>
        <span>{data.phone}</span>
        <span>{data.website}</span>
      </footer>
    </article>
  );
}

export const ProposalComponent: React.FC = () => {
  const [data, setData] = useState<ProposalData>(defaultData);
  const [loaded, setLoaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  
  // Dynamic Editor Theme Sync
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const isDark = theme === 'dark';

  const [zoomScale, setZoomScale] = useState<number>(0.40);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  const documentRef = useRef<HTMLDivElement>(null);
  const [docNativeHeight, setDocNativeHeight] = useState<number>(0);

  // Measure exact DOM height in real-time as content/fonts/images change
  useLayoutEffect(() => {
    if (!documentRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        // Obtains true border-box layout height
        setDocNativeHeight(entry.borderBoxSize[0]?.blockSize || entry.target.clientHeight);
      }
    });

    observer.observe(documentRef.current);
    return () => observer.disconnect();
  }, [data]);

  // LISTEN TO DOM DATA-THEME ATTRIBUTE CHANGES
  useEffect(() => {
    const updateTheme = () => {
      const currentTheme = document.documentElement.dataset.theme;
      setTheme(currentTheme === 'dark' ? 'dark' : 'light');
    };

    updateTheme();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
          updateTheme();
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('norl-web-proposal');
    if (saved) {
      try {
        setData({ ...defaultData, ...JSON.parse(saved) });
      } catch {
        /* retain defaults */
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem('norl-web-proposal', JSON.stringify(data));
  }, [data, loaded]);

  const value = useMemo(() => totals(data), [data]);

  const patch = (next: Partial<ProposalData>) => setData(current => ({ ...current, ...next }));
  const list = (key: 'goals' | 'exclusions', index: number, text: string) => 
    patch({ [key]: data[key].map((val, i) => i === index ? text : val) } as Pick<ProposalData, typeof key>);

  const download = async () => {
  setError('');
  if (
    !data.businessName.trim() ||
    !data.clientName.trim() ||
    !data.title.trim() ||
    !data.deliverables.filter(Boolean).length ||
    value.total <= 0
  ) {
    setError('Add your business name, client name, project title, deliverables, and pricing before downloading.');
    return;
  }

  setDownloading(true);

  try {
    const rawDocumentHtml = renderToStaticMarkup(<ProposalDocument data={data} />);

    const fullPrintHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&family=Work+Sans:wght@300;400;500;600;700;900&display=swap" rel="stylesheet">
          <script src="https://cdn.tailwindcss.com"></script>
          <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            // Swap 'Inter' out for 'Work Sans' here if preferred
            sans: ['Inter', 'Work Sans', 'sans-serif'],
          }
        }
      }
    }
  </script>
          <style>
            
            html, body {
              margin: 0 !important;
              padding: 0 !important;
              height: 100vh !important;
              overflow: hidden !important;
              background: #ffffff;
              -webkit-print-color-adjust: exact;
              font-family: 'Inter', 'Work Sans', sans-serif;
      font-size: 16px;
      line-height: 1.7;
            }
            #proposal-document {
              width: 100% !important;
              max-width: 100% !important;
              box-shadow: none !important;
              border: none !important;
              border-radius: 0 !important;
            }
            /* Prevent orphan page breaks on key sections */
            section, tr, div {
              page-break-inside: avoid !important;
              break-inside: avoid !important;
            }
          </style>
        </head>
        <body class="bg-white">
          ${rawDocumentHtml}
        </body>
      </html>
    `;

    // Send analytics info via headers to PDF endpoint so it's recorded server-side (not a separate client request).
    const response = await fetch('/api/invoice/generate-pdf', {
      method: 'POST',
      headers: { 
        'Content-Type': 'text/html', 
        'x-user-email': data.email, 
        'x-total-amount': totals(data).total.toString(), 
        'x-event': 'proposal_generated',
        'x-document-title': data.title || ''
      },
      body: fullPrintHtml,
    });

    if (!response.ok) throw new Error('Could not generate PDF.');
    const url = URL.createObjectURL(await response.blob());
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.title || 'proposal'}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Could not generate PDF.');
  } finally {
    setDownloading(false);
  }
};
  const uploadLogo = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => patch({ logoUrl: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <div className={`min-h-screen ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
    } p-4 sm:p-6 lg:p-8 font-sans antialiased transition-colors duration-200`}>
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: EDITOR FORM (Adapts to app dark/light mode) */}
        <div className="lg:col-span-6 space-y-6">
          <div className={`rounded-2xl border p-5 shadow-sm flex sm:flex-row flex-col items-start sm:items-center justify-between gap-4 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider mb-1 ${
                isDark ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
              }`}>
                <Sparkles className="w-3 h-3 text-indigo-500" /> Live Generator
              </span>
              <h1 className={`text-xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Web Proposal Builder
              </h1>
            </div>

            <button
              type="button"
              onClick={() => {
                localStorage.removeItem('norl-web-proposal');
                setData(defaultData);
              }}
              className={`inline-flex ml-auto items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                isDark ? 'border-slate-800 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Form
            </button>
          </div>

          <div className={`rounded-2xl border p-6 shadow-sm space-y-8 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <EditorSection title="Business Details" theme={theme}>
              <Fields>
                {input('Business / Freelancer Name', data.businessName, v => patch({ businessName: v }), true, 'text', theme)}
                {input('Email', data.email, v => patch({ email: v }), false, 'email', theme)}
                {input('Phone', data.phone, v => patch({ phone: v }), false, 'text', theme)}
                {input('Website', data.website, v => patch({ website: v }), false, 'text', theme)}
                {input('Address', data.address, v => patch({ address: v }), false, 'text', theme)}
                <div>
                  <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Business Logo <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={uploadLogo}
                    className={`w-full text-xs ${
                      isDark ? 'text-slate-400 file:bg-indigo-950 file:text-indigo-300' : 'text-slate-500 file:bg-indigo-50 file:text-indigo-700'
                    } file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold`}
                  />
                </div>
              </Fields>
            </EditorSection>

            <EditorSection title="Client Information" theme={theme}>
              <Fields>
                {input('Client Name', data.clientName, v => patch({ clientName: v }), true, 'text', theme)}
                {input('Company Name', data.clientCompany, v => patch({ clientCompany: v }), false, 'text', theme)}
                {input('Email', data.clientEmail, v => patch({ clientEmail: v }), false, 'email', theme)}
                {input('Phone', data.clientPhone, v => patch({ clientPhone: v }), false, 'text', theme)}
                {input('Address', data.clientAddress, v => patch({ clientAddress: v }), false, 'text', theme)}
              </Fields>
            </EditorSection>

            <EditorSection title="Project Overview & Goals" theme={theme}>
              <Fields>
                {input('Project Title', data.title, v => patch({ title: v }), true, 'text', theme)}
                {textarea('Project Description', data.description, v => patch({ description: v }), 'Describe what this project will accomplish.', theme)}
                <ListEditor
                  label="Project Goals"
                  items={data.goals}
                  onChange={(i, v) => list('goals', i, v)}
                  onAdd={() => patch({ goals: [...data.goals, ''] })}
                  onRemove={i => patch({ goals: data.goals.filter((_, n) => n !== i) })}
                  theme={theme}
                />
              </Fields>
            </EditorSection>

            <EditorSection title="Deliverables & Scope" theme={theme}>
              <p className={`text-xs mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Select items included in this project:</p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {deliverableOptions.map(option => (
                  <label key={option} className={`flex items-center gap-2 rounded-lg border p-2 text-xs font-medium cursor-pointer transition ${
                    isDark ? 'border-slate-800 bg-slate-950/60 text-slate-300 hover:bg-slate-800' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}>
                    <input
                      type="checkbox"
                      checked={data.deliverables.includes(option)}
                      onChange={() =>
                        patch({
                          deliverables: data.deliverables.includes(option)
                            ? data.deliverables.filter(x => x !== option)
                            : [...data.deliverables, option]
                        })
                      }
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>

              <ListEditor
                label="Custom Deliverables"
                items={data.deliverables.filter(x => !deliverableOptions.includes(x))}
                onChange={(i, v) => {
                  const custom = data.deliverables.filter(x => !deliverableOptions.includes(x));
                  custom[i] = v;
                  patch({ deliverables: [...data.deliverables.filter(x => deliverableOptions.includes(x)), ...custom] });
                }}
                onAdd={() => patch({ deliverables: [...data.deliverables, ''] })}
                onRemove={i => {
                  const custom = data.deliverables.filter(x => !deliverableOptions.includes(x));
                  patch({ deliverables: [...data.deliverables.filter(x => deliverableOptions.includes(x)), ...custom.filter((_, n) => n !== i)] });
                }}
                theme={theme}
              />

              <ListEditor
                label="What's Not Included (Exclusions)"
                items={data.exclusions}
                onChange={(i, v) => list('exclusions', i, v)}
                onAdd={() => patch({ exclusions: [...data.exclusions, ''] })}
                onRemove={i => patch({ exclusions: data.exclusions.filter((_, n) => n !== i) })}
                theme={theme}
              />
            </EditorSection>

            <EditorSection title="Milestone Timeline" theme={theme}>
              <Fields>
                <div className="grid grid-cols-3 gap-3">
                  {input('Start Date', data.startDate, v => patch({ startDate: v }), false, 'date', theme)}
                  {input('Duration', data.duration, v => patch({ duration: v }), false, 'text', theme)}
                  {input('Target Completion', data.completionDate, v => patch({ completionDate: v }), false, 'date', theme)}
                </div>
              </Fields>

              <div className="mt-4 space-y-2">
                {data.milestones.map((milestone, i) => (
                  <div className="grid grid-rows-1 sm:grid-cols-[1fr_1fr_auto] gap-2 items-center" key={milestone.id}>
                    <input
                      placeholder="Phase name"
                      className={`rounded-lg border p-2 text-xs focus:outline-none ${
                        isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
                      }`}
                      value={milestone.name}
                      onChange={e => patch({ milestones: data.milestones.map((m, n) => n === i ? { ...m, name: e.target.value } : m) })}
                    />
                    <input
                      placeholder="Timing (e.g. Week 1)"
                      className={`rounded-lg border p-2 text-xs focus:outline-none ${
                        isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
                      }`}
                      value={milestone.timing}
                      onChange={e => patch({ milestones: data.milestones.map((m, n) => n === i ? { ...m, timing: e.target.value } : m) })}
                    />
                    <Remove  onClick={() => patch({ milestones: data.milestones.filter((_, n) => n !== i) })} />
                  </div>
                ))}
                <Add label="Add Milestone Phase" onClick={() => patch({ milestones: [...data.milestones, { id: uid(), name: 'New Phase', timing: 'Week' }] })} />
              </div>
            </EditorSection>

            <EditorSection title="Pricing & Line Items" theme={theme}>
              <div className="space-y-3">
                {data.items.map((item, i) => (
                  <div className={`rounded-xl border p-3 space-y-2 ${
                    isDark ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50/50'
                  }`} key={item.id}>
                    <div className="flex gap-2">
                      <input
                        placeholder="Service name"
                        className={`w-full rounded-lg border p-2 text-xs font-semibold focus:outline-none ${
                          isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
                        }`}
                        value={item.name}
                        onChange={e => patch({ items: data.items.map((x, n) => n === i ? { ...x, name: e.target.value } : x) })}
                      />
                      <Remove onClick={() => patch({ items: data.items.filter((_, n) => n !== i) })} />
                    </div>
                    <input
                      placeholder="Short description"
                      className={`w-full rounded-lg border p-2 text-xs focus:outline-none ${
                        isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
                      }`}
                      value={item.description}
                      onChange={e => patch({ items: data.items.map((x, n) => n === i ? { ...x, description: e.target.value } : x) })}
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <NumberInput label="Qty" value={item.qty} onChange={v => patch({ items: data.items.map((x, n) => n === i ? { ...x, qty: v } : x) })} theme={theme} />
                      <NumberInput label="Rate ($)" value={item.rate} onChange={v => patch({ items: data.items.map((x, n) => n === i ? { ...x, rate: v } : x) })} theme={theme} />
                      <div>
                        <label className={`text-[11px] font-semibold block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total</label>
                        <p className={`mt-1 font-bold text-xs ${isDark ? 'text-white' : 'text-slate-900'}`}>{currency(item.qty * item.rate)}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Add label="Add Line Item" onClick={() => patch({ items: [...data.items, { id: uid(), name: 'New Service', description: '', qty: 1, rate: 0 }] })} />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <NumberInput label="Discount %" value={data.discountRate} onChange={v => patch({ discountRate: v })} theme={theme} />
                <NumberInput label="Tax %" value={data.taxRate} onChange={v => patch({ taxRate: v })} theme={theme} />
                <NumberInput label="Additional $" value={data.additionalCharge} onChange={v => patch({ additionalCharge: v })} theme={theme} />
              </div>

              <div className={`mt-4 flex justify-between items-center rounded-xl border p-4 font-bold text-sm ${
                isDark ? 'bg-indigo-950/60 border-indigo-900/60 text-indigo-200' : 'bg-indigo-50 border-indigo-100 text-indigo-900'
              }`}>
                <span>Calculated Project Total:</span>
                <span className="text-base">{currency(value.total)}</span>
              </div>
            </EditorSection>

            <EditorSection title="Payment Terms & Legal" theme={theme}>
              <Fields>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Deposit Percentage</label>
                    <select
                      className={`w-full rounded-lg border p-2 text-xs focus:outline-none ${
                        isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
                      }`}
                      value={data.depositPercent}
                      disabled={data.customDeposit > 0}
                      onChange={e => patch({ depositPercent: Number(e.target.value) })}
                    >
                      {[25, 50, 75, 100].map(n => <option key={n} value={n}>{n}% Deposit</option>)}
                    </select>
                  </div>
                  <NumberInput label="Custom Deposit ($)" value={data.customDeposit} onChange={v => patch({ customDeposit: v })} theme={theme} />
                </div>
                {textarea('Payment Schedule', data.paymentSchedule, v => patch({ paymentSchedule: v }), '', theme)}
                {textarea('Revision Policy', data.revisions, v => patch({ revisions: v }), '', theme)}
                {textarea('Terms & Conditions', data.terms, v => patch({ terms: v }), '', theme)}
              </Fields>
            </EditorSection>

          </div>
        </div>
      {/* RIGHT COLUMN: STICKY CANVAS CONTAINER */}
<div className="lg:col-span-6 lg:sticky lg:top-6">
  <div className={`rounded-2xl border p-2 shadow-xl transition-colors ${
    isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
  }`}>
    
    {/* Control Bar */}
    <div className={`flex flex-col sm:flex-row gap-3 items-start sm:gap-0 sm:items-center justify-between border-b pb-2 mb-2 ${
      isDark ? 'border-slate-800' : 'border-slate-200'
    }`}>
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 block">Live Document Preview</span>
        <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Always light mode for accurate PDF preview</p>
      </div>

      <div className="flex items-center gap-2">
        <div className={`flex items-center rounded-lg p-1 border shadow-sm ${
          isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <button
            type="button"
            onClick={() => setZoomScale(s => Math.max(0.10, s - 0.05))}
            className="p-1 hover:text-indigo-500 rounded"
            title="Zoom Out"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] font-mono px-1.5">{Math.round(zoomScale * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoomScale(s => Math.min(1.2, s + 0.05))}
            className="p-1 hover:text-indigo-500 rounded"
            title="Zoom In"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
         
        </div>

        <button
          type="button"
          onClick={download}
          disabled={downloading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3 py-2 text-xs font-bold text-white shadow-md transition disabled:opacity-50"
        >
          {downloading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
          {downloading ? 'Exporting...' : 'PDF'}
        </button>
      </div>
    </div>

   
   {/* PREVIEW WORKSPACE - NO LEFT CLIPPING, PERFECT CENTERING, EXACT BOUNDS */}
<div 
  ref={previewContainerRef}
  className={`w-full overflow-x-auto overflow-y-hidden rounded-xl p-0 flex border transition-colors ${
    isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-200/60 border-slate-200/80'
  }`}
>
  {/* m-auto handles responsive centering AND left-aligned scroll overflow */}
  <div 
    style={{
      width: `calc(920px * ${zoomScale})`,
      height: docNativeHeight ? `calc(${docNativeHeight}px * ${zoomScale})` : 'auto',
      overflow: 'hidden',
      position: 'relative'
    }}
    className="m-auto shrink-0 my-2"
  >
    <div 
    ref={documentRef}
      style={{ 
        width: '920px',
        transform: `scale(${zoomScale})`, 
        transformOrigin: 'top left',
        transition: 'transform 0.15s ease-out'
      }}
      className="shrink-0"
    >
      <ProposalDocument data={data} />
    </div>
  </div>
</div>
    {error && (
      <p className="mt-2 rounded-lg bg-rose-500/20 border border-rose-500/40 p-2 text-xs text-rose-500">
        {error}
      </p>
    )}
  </div>
</div>
      </div>
    </div>
  );
};

function EditorSection({ title, children, theme }: { title: string; children: React.ReactNode; theme: 'light' | 'dark' }) {
  const isDark = theme === 'dark';
  return (
    <div className="space-y-3">
      <h2 className={`text-sm font-bold uppercase tracking-wider border-b pb-2 ${
        isDark ? 'text-white border-slate-800' : 'text-slate-900 border-slate-100'
      }`}>{title}</h2>
      {children}
    </div>
  );
}

function Fields({ children }: { children: React.ReactNode }) {
  return <div className="space-y-3">{children}</div>;
}

function input(label: string, value: string, onChange: (value: string) => void, required = false, type = 'text', theme: 'light' | 'dark' = 'light') {
  const isDark = theme === 'dark';
  return (
    <div>
      <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        type={type}
        className={`w-full rounded-lg border p-2 text-xs focus:outline-none ${
          isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
        }`}
        value={value}
        onChange={e => onChange(e.target.value)}
        required={required}
      />
    </div>
  );
}

function textarea(label: string, value: string, onChange: (value: string) => void, placeholder = '', theme: 'light' | 'dark' = 'light') {
  const isDark = theme === 'dark';
  return (
    <div>
      <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{label}</label>
      <textarea
        className={`w-full rounded-lg border p-2 text-xs min-h-20 resize-y focus:outline-none ${
          isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
        }`}
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

function Add({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1 text-xs font-bold text-indigo-500 hover:text-indigo-600 mt-1">
      <Plus className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function Remove({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="p-2 ml-auto text-slate-400 hover:text-rose-600 rounded-lg transition" title="Remove item">
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

function ListEditor({ label, items, onChange, onAdd, onRemove, theme }: { label: string; items: string[]; onChange: (index: number, value: string) => void; onAdd: () => void; onRemove: (index: number) => void; theme: 'light' | 'dark' }) {
  const isDark = theme === 'dark';
  return (
    <div className="space-y-2 mt-3">
      <label className={`text-xs font-semibold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{label}</label>
      {items.map((item, i) => (
        <div className="flex gap-2" key={i}>
          <input
            className={`w-full rounded-lg border p-2 text-xs focus:outline-none ${
              isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
            }`}
            value={item}
            onChange={e => onChange(i, e.target.value)}
          />
          <Remove onClick={() => onRemove(i)} />
        </div>
      ))}
      <Add label={`Add Item`} onClick={onAdd} />
    </div>
  );
}

function NumberInput({ label, value, onChange, theme }: { label: string; value: number; onChange: (value: number) => void; theme: 'light' | 'dark' }) {
  const isDark = theme === 'dark';
  return (
    <div>
      <label className={`text-[11px] font-semibold block mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</label>
      <input
        type="number"
        min="0"
        className={`w-full rounded-lg border p-2 text-xs focus:outline-none ${
          isDark ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-900'
        }`}
        value={value}
        onChange={e => onChange(Number(e.target.value) || 0)}
      />
    </div>
  );
}

export default ProposalComponent;