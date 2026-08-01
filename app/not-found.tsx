import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page section flex min-h-[50vh] flex-col items-center justify-center text-center">
      <span className="eyebrow">404</span>
      <h1 className="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-navy-500">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </section>
  );
}
