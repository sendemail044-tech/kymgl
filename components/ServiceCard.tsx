import Link from "next/link";
import { Service } from "@/lib/services";
import { IconArrowRight } from "@/components/icons";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link href={`/services#${service.slug}`} className="card group flex flex-col">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-teal-300">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-navy-900">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
        {service.shortDescription}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600">
        Learn more
        <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
