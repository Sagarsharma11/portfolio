import type { Metadata } from "next";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Section from "@/utils/components/Section";
import Reveal from "@/utils/components/Reveal";
import { SERVICES, PROCESS, FAQS } from "@/data/services";
import { HiCheck, HiOutlineExternalLink, HiOutlineClock } from "react-icons/hi";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Services | Sagar Sharma, Freelance Full Stack Developer",
  description:
    "Hire Sagar Sharma for landing pages, full-stack web apps, online stores, AI chatbots, automation, bug fixes, and 1-on-1 tutoring in full stack development, Java, Python and AI.",
};

const EMAIL = "mailto:sagarsharmatech00@gmail.com?subject=Project%20enquiry";
const WHATSAPP = "https://wa.me/917366986973?text=Hi%20Sagar%2C%20I%27d%20like%20to%20discuss%20a%20project.";

export default function ServicesPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <Section className="pb-10 pt-16 lg:pt-24">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Available for freelance projects
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-neutral-50 sm:text-5xl">
            Services that help your business <span className="text-gradient">grow online</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-neutral-400">
            From a simple landing page to a full AI-powered web app, I build fast, reliable software
            with clear pricing and on-time delivery. I also offer 1-on-1 tutoring and mentoring in
            full stack development, Java, Python and AI. Pick a service below or tell me what you need.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={EMAIL}
              className="rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-neutral-950 transition-transform hover:scale-105"
            >
              Get a free quote
            </a>
            <a
              href="#services-list"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-neutral-100 transition-colors hover:border-neutral-500"
            >
              Browse services
            </a>
          </div>
        </Reveal>
      </Section>

      {/* Services */}
      <Section id="services-list" className="pt-10">
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.slug} delayMs={(i % 2) * 80} className={`h-full ${s.wide ? "md:col-span-2" : ""}`}>
                <article
                  id={s.slug}
                  className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-neutral-600"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient text-neutral-950">
                      <Icon size={24} />
                    </span>
                    <div className="text-right">
                      <p className="font-semibold text-neutral-50">{s.price}</p>
                      <p className="mt-1 flex items-center justify-end gap-1 text-xs text-neutral-500">
                        <HiOutlineClock size={13} /> {s.timeline}
                      </p>
                    </div>
                  </div>

                  <h2 className="mt-5 text-xl font-semibold text-neutral-50">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{s.summary}</p>

                  <ul className={`mt-5 grid gap-2 ${s.wide ? "md:grid-cols-2 md:gap-x-8" : ""}`}>
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2 text-sm text-neutral-300">
                        <HiCheck className="mt-0.5 flex-shrink-0 text-indigo-400" size={16} />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tech.map((t) => (
                      <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-neutral-500">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                    <a
                      href={`${EMAIL}%3A%20${encodeURIComponent(s.title)}`}
                      className="rounded-full bg-neutral-100 px-5 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-white"
                    >
                      {s.slug === "tutoring" ? "Book a free intro call" : "Request a quote"}
                    </a>
                    {s.demo && (
                      <a
                        href={s.demo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-neutral-50"
                      >
                        <HiOutlineExternalLink size={15} /> Live demo: {s.demo.label}
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Process */}
      <Section>
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-indigo-400">Process</p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-50 sm:text-4xl">How we&apos;ll work together</h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <Reveal key={step.title} delayMs={i * 80}>
              <li className="h-full rounded-xl border border-border bg-surface p-6">
                <span className="text-gradient text-3xl font-bold">0{i + 1}</span>
                <h3 className="mt-3 font-semibold text-neutral-50">{step.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section>
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-indigo-400">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-50 sm:text-4xl">Common questions</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
          {FAQS.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-neutral-100">
                {f.q}
                <span className="text-xl text-neutral-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-14 text-center">
            <div className="absolute inset-0 -z-10 bg-accent-gradient opacity-10" />
            <h2 className="text-3xl font-bold text-neutral-50 sm:text-4xl">Have a project in mind?</h2>
            <p className="mx-auto mt-4 max-w-xl text-neutral-400">
              Tell me about it and I&apos;ll reply within 24 hours with ideas and a fixed quote.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={EMAIL}
                className="flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-neutral-950 transition-transform hover:scale-105"
              >
                <FaEnvelope size={15} /> Email me
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-neutral-100 transition-colors hover:border-neutral-500"
              >
                <FaWhatsapp size={17} /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </Section>

      <Footer />
    </main>
  );
}
