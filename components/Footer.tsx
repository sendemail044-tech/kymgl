import Link from "next/link";
import Logo from "@/components/Logo";

const SERVICES = [
  "Market Research",
  "Primary Research Interviews",
  "AI Research Agentic Solutions",
  "Competitive Intelligence",
];

const COMPANY = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-100 bg-navy-950 text-navy-200">
      <div className="container-page grid grid-cols-1 gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">
            Custom research solutions for healthcare and healthtech leaders —
            blending AI-driven research agents with human-in-the-loop rigor
            to deliver intelligence you can act on.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="mt-4 space-y-3">
            {SERVICES.map((service) => (
              <li key={service}>
                <Link
                  href="/services"
                  className="text-sm text-navy-300 transition-colors hover:text-teal-300"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-3">
            {COMPANY.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-navy-300 transition-colors hover:text-teal-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 text-sm text-navy-300">
            <a
              href="mailto:hello@kymglobalinsights.com"
              className="block transition-colors hover:text-teal-300"
            >
              hello@kymglobalinsights.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-navy-400 md:flex-row">
          <p>© {year} KYM Global Insights. All rights reserved.</p>
          <p>Market Intelligence Agent</p>
        </div>
      </div>
    </footer>
  );
}
