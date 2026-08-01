import Link from "next/link";
import { services } from "@/lib/services";
import ServiceCard from "@/components/ServiceCard";
import {
  IconCheck,
  IconHeartPulse,
  IconBuilding,
  IconFlask,
  IconSparkle,
  IconUsers,
  IconShield,
} from "@/components/icons";

const APPROACH_POINTS = [
  {
    icon: IconSparkle,
    title: "AI-accelerated execution",
    description:
      "Purpose-built research agents scan, structure, and synthesize literature, trials, filings, and market signals at a pace manual research can't match.",
  },
  {
    icon: IconUsers,
    title: "Human-in-the-loop rigor",
    description:
      "Every AI-generated finding is reviewed, validated, and contextualized by experienced researchers before it reaches you — no unchecked outputs.",
  },
  {
    icon: IconShield,
    title: "Built for regulated industries",
    description:
      "Our methodology is designed around the scientific and regulatory nuance of healthcare and healthtech, not adapted from generic market research.",
  },
];

const INDUSTRIES = [
  {
    icon: IconHeartPulse,
    title: "Healthcare Providers & Payers",
    description: "Hospitals, health systems, and payer organizations navigating clinical, operational, and access decisions.",
  },
  {
    icon: IconFlask,
    title: "HealthTech & Life Sciences",
    description: "Digital health, medtech, and life sciences companies validating markets and tracking competitive dynamics.",
  },
  {
    icon: IconBuilding,
    title: "Consulting Firms",
    description: "Strategy and management consultancies embedding custom research into client engagements.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -top-24 right-[-10%] h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="container-page relative section pb-20 pt-24 md:pb-28 md:pt-32">
          <div className="max-w-3xl">
            <span className="eyebrow text-teal-300">Market Intelligence Agent</span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              Research intelligence for healthcare&rsquo;s hardest questions
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              KYM Global Insights delivers custom market research and AI-powered
              research solutions for the consulting and healthtech leaders who
              shape healthcare. We pair AI research agents with human-in-the-loop
              rigor to turn complex questions into decision-ready intelligence.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Start a Conversation
              </Link>
              <Link href="/services" className="btn-ghost-light">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value props / trust strip */}
      <section className="border-b border-navy-100 bg-white">
        <div className="container-page grid grid-cols-1 gap-8 py-12 sm:grid-cols-3">
          {[
            "Custom research, not off-the-shelf reports",
            "AI-accelerated, human-validated methodology",
            "Deep focus on healthcare & healthtech",
          ].map((point) => (
            <div key={point} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-teal-50 text-teal-600">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-medium text-navy-700">{point}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services overview */}
      <section className="section bg-navy-50/40">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">What We Do</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Core Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-500">
              End-to-end research support — from foundational market
              understanding to always-on competitive monitoring — built for
              teams that need clarity, not just data.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Our Approach</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              AI-powered. Human-validated.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-500">
              We believe research in healthcare demands both the speed of AI
              and the judgment of experienced researchers. Neither alone is
              enough — so we build every engagement around both.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {APPROACH_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="rounded-xl border border-navy-100 p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section bg-navy-900">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow text-teal-300">Who We Serve</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for healthcare&rsquo;s decision-makers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-300">
              We work as an extension of research and strategy teams across
              the healthcare ecosystem.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-teal-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-300">
                    {industry.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-teal-600 px-8 py-12 md:flex-row md:items-center md:px-14">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Let&rsquo;s talk about your research needs
              </h2>
              <p className="mt-3 max-w-xl text-teal-50">
                Tell us about the question you&rsquo;re trying to answer — we&rsquo;ll
                help you scope the right research approach.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn bg-white text-teal-700 hover:bg-teal-50 whitespace-nowrap"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
