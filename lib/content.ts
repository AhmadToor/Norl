import {
  ArrowRight,
  BadgeCheck,
  FileText,
  ShieldCheck,
  type LucideIcon
} from "lucide-react";

export type Tool = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  cta: string;
  icon: string | LucideIcon;
  highlight: string;
};

export const navigation = [
  { label: "Tools", href: "/tools" },
  { label: "Blogs", href: "/blog" },
  { label: "About", href: "/about" }
];


export const tools: Tool[] = [
{
  slug: "web-proposal",
  title: "Proposal & Contract Generator",
  description:
    "Create professional proposals with scope, pricing, timelines, terms, and deposit requests—then send them to clients in minutes.",
  longDescription:
    "Build a polished, client-ready proposal with your scope, deliverables, pricing, timeline, revisions, contract terms, and deposit request—all in one simple workflow.",
  cta: "Create Proposal",
  icon: "FileText",
  highlight: "Turn proposals into paid projects →"
},
  {
    slug: "free-invoice-generator",
    title: "Free Invoice Generator",
    description: "Create polished invoices in minutes with a clean, professional layout once project work is completed.",
    longDescription:
      "A focused invoice workflow that helps freelancers produce clear, branded invoices without extra setup.",
    cta: "Open Tool",
    icon: 'FileText',
    highlight: "Build free invoice →"
  },
  // {
  //   slug: "quote-generator",
  //   title: "Quote Generator",
  //   description: "Send confident project quotes with scope, pricing, and simple approval flow.",
  //   longDescription:
  //     "Draft clear quotes that keep expectations aligned before work begins and reduce back-and-forth.",
  //   cta: "Open Tool",
  //   icon: BookOpenText,
  //   highlight: "Ideal for service proposals"
  // },
  // {
  //   slug: "vat-calculator",
  //   title: "VAT Calculator",
  //   description: "Estimate tax quickly with a calm interface built for everyday finance checks.",
  //   longDescription:
  //     "A lightweight calculator for tax-inclusive and tax-exclusive pricing when you need fast answers.",
  //   cta: "Open Tool",
  //   icon: Calculator,
  //   highlight: "Useful for regional tax planning"
  // },
  // {
  //   slug: "profit-calculator",
  //   title: "Profit Calculator",
  //   description: "Understand margins and keep projects healthy with simple financial clarity.",
  //   longDescription:
  //     "Compare revenue, costs, and margin so you can price work with confidence and avoid guesswork.",
  //   cta: "Open Tool",
  //   icon: TrendingUp,
  //   highlight: "Helpful for pricing decisions"
  // }
];

export const benefits = [
  {
    title: "Clear Project Terms",
    description: "Set scope, pricing, timelines, revisions, and deposit terms before work begins.",
    icon: ShieldCheck
  },
  {
    title: "Zero Setup For You",
    description: "Create and download a polished proposal directly in your browser without an account.",
    icon: BadgeCheck
  },
  {
    title: "100% Free Starter Tools",
    description: "Create clear business documents instantly without distracting paywalls or complex setups.",
    icon: ArrowRight
  }
];

// export const articles = [
//   {
//     slug: "how-to-create-professional-invoices",
//     title: "How To Create Professional Invoices",
//     excerpt: "A simple process for making invoices clear, credible, and easy for clients to approve.",
//     author: "Maya Rahman",
//     date: "June 28, 2026",
//     readTime: "6 min read",
//     category: "Invoicing"
//   },
//   {
//     slug: "invoice-vs-quote-whats-the-difference",
//     title: "Invoice vs Quote: What's The Difference?",
//     excerpt: "Learn when to use each document so your workflow stays smooth from pitch to payment.",
//     author: "Daniel Chen",
//     date: "June 25, 2026",
//     readTime: "5 min read",
//     category: "Business Basics"
//   },
//   {
//     slug: "best-invoice-templates-for-freelancers",
//     title: "Best Invoice Templates For Freelancers",
//     excerpt: "A calm, readable template system designed to reduce friction and support trust.",
//     author: "Aisha Khan",
//     date: "June 21, 2026",
//     readTime: "7 min read",
//     category: "Templates"
//   }
// ];

// const seedBlogArticles: BlogArticle[] = [
//   {
//     slug: "how-to-create-professional-invoices",
//     title: "How To Create Professional Invoices",
//     excerpt: "A simple process for making invoices clear, credible, and easy for clients to approve.",
//     author: "Maya Rahman",
//     date: "June 28, 2026",
//     readTime: "6 min read",
//     category: "Invoicing",
//     content: {
//       intro:
//         "A professional invoice should feel easy to scan, simple to trust, and calm enough for long sessions of work.",
//       sections: [
//         {
//           heading: "Why clarity matters",
//           body:
//             "The best invoices reduce uncertainty. Keep the layout quiet, place the total near the top, and use a clear hierarchy so clients can understand the amount without hunting for details."
//         },
//         {
//           heading: "Invoice vs quote workflow",
//           body:
//             "Use quotes before work begins and invoices after the work has been completed or billed. Separating those steps keeps your process predictable and removes friction from approvals."
//         },
//         {
//           heading: "A simple client-friendly process",
//           body:
//             "Start with a clean template, add the right date and payment terms, then export a PDF that looks consistent on every device. That consistency builds trust."
//         }
//       ]
//     }
//   },
//   {
//     slug: "invoice-vs-quote-whats-the-difference",
//     title: "Invoice vs Quote: What's The Difference?",
//     excerpt: "Learn when to use each document so your workflow stays smooth from pitch to payment.",
//     author: "Daniel Chen",
//     date: "June 25, 2026",
//     readTime: "5 min read",
//     category: "Business Basics",
//     content: {
//       intro:
//         "These two documents often get mixed up. A clear distinction helps your workflow stay organized and professional.",
//       sections: [
//         {
//           heading: "What a quote is for",
//           body:
//             "A quote sets expectations before work begins. It gives the client a proposed scope, timeline, and price so both sides can agree on the plan."
//         },
//         {
//           heading: "What an invoice is for",
//           body:
//             "An invoice requests payment after work has started or finished. It should be direct, accurate, and easy to reconcile with the agreed quote."
//         },
//         {
//           heading: "A lightweight decision rule",
//           body:
//             "If you are asking for approval, use a quote. If you are asking for payment, use an invoice. That simple rule is enough for most small businesses."
//         }
//       ]
//     }
//   },
//   {
//     slug: "best-invoice-templates-for-freelancers",
//     title: "Best Invoice Templates For Freelancers",
//     excerpt: "A calm, readable template system designed to reduce friction and support trust.",
//     author: "Aisha Khan",
//     date: "June 21, 2026",
//     readTime: "7 min read",
//     category: "Templates",
//     content: {
//       intro:
//         "A good template should reduce thinking. It should be readable, calm, and flexible enough for different project types.",
//       sections: [
//         {
//           heading: "Keep the structure steady",
//           body:
//             "A stable structure helps clients know where to look every time. Use the same order for company details, client details, line items, and totals."
//         },
//         {
//           heading: "Use spacing as a design tool",
//           body:
//             "Generous whitespace improves legibility and makes the document feel more trustworthy. It also helps long lines of text remain comfortable to read."
//         },
//         {
//           heading: "Make totals obvious",
//           body:
//             "The total should be easy to find in one glance. Use strong contrast, a clear label, and enough spacing around the summary block to remove ambiguity."
//         }
//       ]
//     }
//   }
// ];
export const InvoiceFAQ = [
  {
    question: "Is this invoice generator free?",
    answer:
      "Yes. You can create and download unlimited professional invoices completely free."
  },

  {
    question: "Can I add my business logo?",
    answer:
      "Absolutely. Upload your logo and personalize your invoice to match your brand."
  },

  {
    question: "Can I add payment QR codes?",
    answer:
      "Yes. Customers can scan your QR code and pay instantly without extra steps."
  },

  {
    question: "Do I need an account?",
    answer:
      "No signup is required. Everything works directly inside your browser."
  },

  {
    question: "Can I download PDF invoices?",
    answer:
      "Yes. Every invoice is optimized for clean, professional A4 PDF exports."
  }
];
