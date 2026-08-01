import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import { IconCheck } from "@/components/icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Market research, primary research interviews, AI research agentic solutions, and competitive intelligence for healthcare and healthtech leaders.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950">
        <div className="container-page section pb-16 pt-20 md:pt-24">
          <span className="eyebrow text-teal-300">Services</span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Research built around your decision, not a template
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">
            Four core capabilities, deployed independently or as a single
            integrated research engagement — each combining AI-driven speed
            with human research judgment.
          </p>
        </div>
      </section>

      <div className="divide-y divide-navy-100">
        {services.map((service, index) => {
          const Icon = service.icon;
          const reversed = index % 2 === 1;
          return (
            <section key={service.slug} id={service.slug} className="scroll-mt-24">
              <div className="container-page section">
                <div
                  className={`grid grid-cols-1 items-start gap-12 lg:grid-cols-5 ${
                    reversed ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <div className={`lg:col-span-2 ${reversed ? "lg:[direction:ltr]" : ""}`}>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-teal-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-navy-500">
                      {service.description}
                    </p>
                    <Link href="/contact" className="btn-secondary mt-6">
                      Discuss This Service
                    </Link>
                  </div>

                  <div className={`lg:col-span-3 ${reversed ? "lg:[direction:ltr]" : ""}`}>
                    <div className="rounded-xl border border-navy-100 bg-navy-50/50 p-8">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-400">
                        What&rsquo;s Included
                      </h3>
                      <ul className="mt-5 space-y-4">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-teal-100 text-teal-700">
                              <IconCheck className="h-3 w-3" />
                            </span>
                            <span className="text-sm leading-relaxed text-navy-700">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="section bg-navy-50/40">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-navy-100 bg-white px-8 py-12 shadow-card md:flex-row md:items-center md:px-14">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Not sure which service fits?
              </h2>
              <p className="mt-3 max-w-xl text-navy-500">
                Most engagements combine two or more of these capabilities.
                Tell us about your research question and we&rsquo;ll recommend
                an approach.
              </p>
            </div>
            <Link href="/contact" className="btn-primary whitespace-nowrap">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
