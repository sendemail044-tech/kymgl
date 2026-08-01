"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

// Replace with your Formspree endpoint (https://formspree.io) or any form
// backend that accepts a standard POST with FormData. Leave as-is and the
// form will fall back to a mailto link.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

const SERVICE_OPTIONS = [
  "Market Research",
  "Primary Research Interviews",
  "AI Research Agentic Solutions",
  "Competitive Intelligence",
  "Not sure yet",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(
        `Website inquiry from ${formData.get("name") ?? ""}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\nCompany: ${formData.get("company")}\nInterested in: ${formData.get("interest")}\n\n${formData.get("message")}`
      );
      window.location.href = `mailto:hello@kymglobalinsights.com?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-8 text-center">
        <h3 className="font-display text-xl font-semibold text-navy-900">
          Message sent
        </h3>
        <p className="mt-2 text-sm text-navy-600">
          Thank you for reaching out. Our team will get back to you within
          one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-navy-700">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-md border border-navy-200 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-navy-700">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-md border border-navy-200 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="text-sm font-medium text-navy-700">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="mt-1.5 w-full rounded-md border border-navy-200 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            placeholder="Company name"
          />
        </div>
        <div>
          <label htmlFor="interest" className="text-sm font-medium text-navy-700">
            Interested in
          </label>
          <select
            id="interest"
            name="interest"
            className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            defaultValue={SERVICE_OPTIONS[4]}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy-700">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-md border border-navy-200 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
          placeholder="Tell us about the research question you're trying to answer..."
        />
      </div>

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or email us directly at{" "}
          <a href="mailto:hello@kymglobalinsights.com" className="underline">
            hello@kymglobalinsights.com
          </a>
          .
        </p>
      )}
    </form>
  );
}
