import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { IconMail, IconUsers, IconBuilding } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with KYM Global Insights to discuss market research, primary research interviews, AI research agentic solutions, or competitive intelligence.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950">
        <div className="container-page section pb-16 pt-20 md:pt-24">
          <span className="eyebrow text-teal-300">Contact</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&rsquo;s talk about your research needs
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">
            Whether you have a defined research brief or an open-ended
            question, we&rsquo;ll help you scope the right approach.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-navy-100 bg-white p-7 shadow-card sm:p-9">
              <h2 className="font-display text-xl font-semibold text-navy-900">
                Send us a message
              </h2>
              <p className="mt-1.5 text-sm text-navy-500">
                We typically respond within one business day.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-800 text-teal-300">
                  <IconMail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@kymglobalinsights.com"
                    className="mt-1 block text-sm text-navy-500 hover:text-teal-600"
                  >
                    hello@kymglobalinsights.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-800 text-teal-300">
                  <IconUsers className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    New Business
                  </h3>
                  <p className="mt-1 text-sm text-navy-500">
                    For consulting and healthtech partnerships, tell us about
                    your research question and team size.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-navy-800 text-teal-300">
                  <IconBuilding className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    Existing Clients
                  </h3>
                  <p className="mt-1 text-sm text-navy-500">
                    Reach out directly to your research lead, or use the
                    form and mention your ongoing engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
