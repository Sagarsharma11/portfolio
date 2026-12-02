import React from "react";
import Link from "next/link";
import Section from "@/utils/components/Section";
import Reveal from "@/utils/components/Reveal";
import { SERVICES } from "@/data/services";
import { HiArrowRight } from "react-icons/hi";

const Services = () => {
  return (
    <Section id="services">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-indigo-400">Hire me</p>
            <h2 className="mt-2 text-3xl font-bold text-neutral-50 sm:text-4xl">Freelance services</h2>
          </div>
          <Link
            href="/services"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-300 transition-colors hover:text-neutral-50"
          >
            Pricing & details <HiArrowRight size={16} />
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.slug} delayMs={i * 60} className={`h-full ${s.wide ? "sm:col-span-2 lg:col-span-3" : ""}`}>
              <Link
                href={`/services#${s.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-neutral-600"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-gradient text-neutral-950">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 font-semibold text-neutral-50">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">{s.summary}</p>
                <p className="mt-4 flex items-center justify-between text-sm">
                  <span className="font-medium text-neutral-200">{s.price}</span>
                  <HiArrowRight className="text-neutral-500 transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
};

export default Services;
