import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="34" height="34" rx="8" className={light ? "fill-white/10" : "fill-navy-800"} />
        <circle cx="11" cy="21" r="3.2" className="fill-teal-400" />
        <circle cx="17" cy="12" r="3.2" className={light ? "fill-white" : "fill-white"} />
        <circle cx="24" cy="19" r="3.2" className="fill-teal-300" />
        <path
          d="M11 21L17 12L24 19"
          stroke={light ? "#ffffff" : "#ffffff"}
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-bold tracking-tight ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          KYM Global Insights
        </span>
        <span
          className={`mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] ${
            light ? "text-white/60" : "text-navy-400"
          }`}
        >
          Market Intelligence Agent
        </span>
      </span>
    </Link>
  );
}
