import type { IconType } from "react-icons";
import { HiOutlineDesktopComputer, HiOutlineShoppingCart, HiOutlineChatAlt2, HiOutlineCog, HiOutlineCode, HiOutlineAcademicCap } from "react-icons/hi";
import { HiOutlineBugAnt } from "react-icons/hi2";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon: IconType;
  price: string;
  timeline: string;
  deliverables: string[];
  tech: string[];
  demo?: { label: string; href: string };
  /** Shown full-width in service grids. */
  wide?: boolean;
};

// Live demos are static pages in /public/demos.
const demo = (name: string) => `/demos/projects/${name}/index.html`;

export const SERVICES: Service[] = [
  {
    slug: "websites",
    title: "Landing Pages & Business Websites",
    summary:
      "A fast, mobile-friendly website that explains what you do and turns visitors into enquiries, bookings or sales.",
    icon: HiOutlineDesktopComputer,
    price: "From $150",
    timeline: "3–5 days",
    deliverables: [
      "Custom responsive design (mobile, tablet, desktop)",
      "Contact or booking form with validation",
      "Basic SEO, meta tags and Google Maps",
      "Deployment to your domain",
    ],
    tech: ["Next.js", "React", "Tailwind CSS"],
    demo: { label: "Café landing page", href: demo("cafe") },
  },
  {
    slug: "web-apps",
    title: "Full-Stack Web Apps & MVPs",
    summary:
      "Dashboards, portals and SaaS MVPs, built end to end with authentication, a database and APIs, ready for real users.",
    icon: HiOutlineCode,
    price: "From $800",
    timeline: "2–6 weeks",
    deliverables: [
      "Frontend + backend + database",
      "User login, roles and admin panel",
      "REST or GraphQL APIs",
      "Production deployment and handover docs",
    ],
    tech: ["Next.js", "Node.js", "MongoDB", "PostgreSQL"],
  },
  {
    slug: "ecommerce",
    title: "Online Store Setup",
    summary:
      "Start selling online, or fix the store you already have. Product catalogue, cart, payments and a smooth checkout.",
    icon: HiOutlineShoppingCart,
    price: "From $200",
    timeline: "5–7 days",
    deliverables: [
      "Shopify, WooCommerce or custom store",
      "Product upload, categories and filters",
      "Payment gateway setup (Stripe, Razorpay, PayPal)",
      "Fixes and speed improvements for existing stores",
    ],
    tech: ["Shopify", "WooCommerce", "Next.js", "Stripe"],
    demo: { label: "Plant store demo", href: demo("plant-store") },
  },
  {
    slug: "ai-chatbots",
    title: "AI Chatbots & Assistants",
    summary:
      "A chat assistant on your website or WhatsApp that answers customer questions 24/7, captures leads and books appointments, trained on your own content.",
    icon: HiOutlineChatAlt2,
    price: "From $250",
    timeline: "5–10 days",
    deliverables: [
      "Answers from your FAQs, docs or website (RAG)",
      "Lead capture and appointment booking flows",
      "Hand-off to a human by email or WhatsApp",
      "Dashboard of conversations",
    ],
    tech: ["LLMs", "RAG", "Vector Search", "Node.js"],
    demo: { label: "Clinic assistant demo", href: demo("clinic-chatbot") },
  },
  {
    slug: "automation",
    title: "Automation & Data Scripts",
    summary:
      "Stop doing repetitive work by hand. I automate spreadsheets, reports, data collection and email workflows.",
    icon: HiOutlineCog,
    price: "From $80",
    timeline: "1–3 days",
    deliverables: [
      "Excel / CSV / Google Sheets cleanup and merging",
      "Web scraping and data extraction (incl. PDFs)",
      "Scheduled reports and email automation",
      "Simple tools your team can run in one click",
    ],
    tech: ["Python", "Node.js", "Google APIs"],
    demo: { label: "Spreadsheet cleaner demo", href: demo("sheet-cleaner") },
  },
  {
    slug: "bug-fixes",
    title: "Bug Fixes & Small Features",
    summary:
      "Something broken, slow or half-finished? I find the root cause, fix it properly and explain what went wrong.",
    icon: HiOutlineBugAnt,
    price: "From $25/hr",
    timeline: "Same-day start",
    deliverables: [
      "React, Next.js, Node.js and JavaScript fixes",
      "Layout and mobile responsiveness issues",
      "Performance and page-speed improvements",
      "New features added to existing code",
    ],
    tech: ["React", "Next.js", "Node.js", "TypeScript"],
    demo: { label: "Bug fix showcase", href: demo("bug-fixes") },
  },
  {
    slug: "tutoring",
    title: "Tutoring & Mentoring: Full Stack, Java, Python & AI",
    summary:
      "1-on-1 live online lessons for students, career switchers and working developers, from 7 years of tutoring and 5+ years building production software. Learn by building real projects, not just watching videos.",
    icon: HiOutlineAcademicCap,
    price: "From $25/hr",
    timeline: "Free 15-min intro call",
    deliverables: [
      "Full stack web development: React, Next.js, Node.js, MongoDB, SQL",
      "Java, Python and JavaScript/TypeScript from basics to advanced",
      "AI engineering: LLM APIs, RAG pipelines, AI agents",
      "Interview prep: DSA, system design, mock interviews",
      "Code reviews, project guidance and career mentoring",
      "Flexible hours for US, UK, Europe and Australia time zones",
    ],
    tech: ["Java", "Python", "JavaScript", "React", "Node.js", "Next.js", "AI / LLMs", "DSA"],
    wide: true,
  },
];

export const PROCESS = [
  { title: "Share your idea", text: "Tell me what you need on a quick call or message." },
  { title: "Get a fixed quote", text: "Clear scope, price and deadline within 24 hours." },
  { title: "Build & review", text: "Regular updates and a preview link before launch." },
  { title: "Launch & support", text: "Go live together, plus 14 days of free fixes." },
];

export const FAQS = [
  {
    q: "How do payments work?",
    a: "For fixed-price projects I usually take 50% upfront and 50% on delivery. Larger projects are split into milestones. I also work through Upwork, Fiverr and Contra if you prefer.",
  },
  {
    q: "What if I need changes after delivery?",
    a: "Every project includes revisions during the build and 14 days of free bug fixes after launch. Ongoing maintenance plans are available too.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I work remotely with clients worldwide and overlap with US, UK, EU and Middle East working hours.",
  },
  {
    q: "How do tutoring sessions work?",
    a: "We start with a free 15-minute call to understand your goals and level. Then I plan a personal roadmap, and we meet live over Google Meet or Zoom with screen sharing. You get notes, exercises and project feedback after each session. Packages of 5 or 10 sessions get a discount.",
  },
  {
    q: "Will I own the code?",
    a: "Yes. Once the project is paid for, the code, designs and content are fully yours.",
  },
];
