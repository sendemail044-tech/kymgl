import type { Metadata } from "next";
import Link from "next/link";
import {
  IconSparkle,
  IconUsers,
  IconShield,
  IconTarget,
  IconHeartPulse,
  IconFlask,
  IconBuilding,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "KYM Global Insights is a market intelligence agent providing custom research solutions to consulting and healthtech leaders, powered by AI with human-in-the-loop rigor.",
};

const VALUES = [
  {
    icon: IconTarget,
    title: "Precision over volume",
    description:
      "We'd rather deliver one well-triangulated insight than a hundred loosely-sourced data points. Every finding is built to withstand scrutiny.",
  },
  {
    icon: IconSparkle,
    title: "AI as an accelerant, not a shortcut",
    description:
      "We use AI research agents to move faster and see further — never as a substitute for expert judgment on what the findings actually mean.",
  },
  {
    icon: IconUsers,
    title: "Human expertise, always in the loop",
    description:
      "Researchers with domain depth in healthcare and healthtech review, challenge, and validate every AI-assisted output before it reaches a client.",
  },
  {
    icon: IconShield,
    title: "Built for scrutiny",
    description:
      "Our clients use our research to make high-stakes decisions. We hold every deliverable to a standard that can stand up to a boardroom or a regulator.",
  },
];

const INDUSTRIES = [
  {
    icon: IconHeartPulse,
    title: "Healthcare Providers & Payers",
  },
  {
    icon: IconFlask,
    title: "HealthTech & Life Sciences",
  },
  {
    icon: IconBuilding,
    title: "Consulting Firms",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950">
        <div className="container-page section pb-16 pt-20 md:pt-24">
          <span className="eyebrow text-teal-300">About Us</span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            A market intelligence agent for healthcare&rsquo;s toughest
            questions
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">
            KYM Global Insights was built on a simple premise: healthcare
            and healthtech decisions deserve research that is both faster
            and more rigorous than the industry standard.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow">Our Mission</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900">
              Custom research, built for how healthcare actually decides
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-navy-600">
            <p>
              We are a market intelligence firm focused exclusively on
              healthcare and the businesses that serve it. We work as a
              research partner to leading consulting firms and healthtech
              companies, delivering custom research rather than off-the-shelf
              syndicated reports.
            </p>
            <p>
              Our core focus is leveraging AI in research with a human in the
              loop — using AI research agents to scale discovery, monitoring,
              and synthesis, while experienced researchers validate every
              output for accuracy, relevance, and nuance. It&rsquo;s an
              approach built for the pace healthcare moves at today, without
              compromising on the rigor healthcare decisions demand.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-navy-50/40">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">How We Work</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              What guides every engagement
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-teal-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="section">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Who We Serve</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Trusted by research and strategy teams
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-500">
              We partner with leading consulting firms and healthtech
              businesses, acting as an embedded research capability for
              their most important market questions.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.title}
                  className="flex items-center gap-4 rounded-xl border border-navy-100 p-6"
                >
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-base font-semibold text-navy-900">
                    {industry.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-navy-50/40">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-navy-950 px-8 py-12 md:flex-row md:items-center md:px-14">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Want to work with us?
              </h2>
              <p className="mt-3 max-w-xl text-navy-300">
                We&rsquo;d love to learn about your research needs and how we
                can help.
              </p>
            </div>
            <Link href="/contact" className="btn-primary whitespace-nowrap">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
