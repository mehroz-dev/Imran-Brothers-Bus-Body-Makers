"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowRight } from "@/components/icons";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

const OTHER = "other";

// Option values are product slugs, so `?type=<slug>` pre-selects one.
const projectTypes = [
  ...products.map((product) => ({
    value: product.slug,
    label: product.formLabel,
  })),
  { value: OTHER, label: "Something else" },
];

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  chassis: "",
  seating: "",
  quantity: "",
  message: "",
};

type Field = keyof typeof emptyForm;

const fieldClass =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-ink outline-none transition placeholder:text-white/30 focus:border-brand-bright focus:ring-4 focus:ring-brand/20 [&>option]:bg-panel";

function Label({
  children,
  optional,
}: {
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <span className="mb-1.5 block font-medium text-ink">
      {children}
      {optional ? (
        <span className="font-normal text-muted"> (optional)</span>
      ) : null}
    </span>
  );
}

/**
 * The form with the project type taken from `?type=`. Reading the query on the
 * client keeps /contact statically rendered; needs a Suspense boundary.
 */
export function PrefilledContactForm() {
  const type = useSearchParams().get("type") ?? "";
  return <ContactForm key={type} defaultType={type} />;
}

/** Opens the visitor's email client with the quotation request pre-filled. */
export function ContactForm({ defaultType = "" }: { defaultType?: string }) {
  const [values, setValues] = useState(() => ({
    ...emptyForm,
    projectType: projectTypes.some((type) => type.value === defaultType)
      ? defaultType
      : "",
  }));
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.name.trim() || !values.phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }

    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      setError("Please enter a valid email address, or leave it empty.");
      return;
    }

    const typeLabel =
      projectTypes.find((type) => type.value === values.projectType)?.label ??
      "Not specified";

    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email || "Not provided"}`,
      `Project type: ${typeLabel}`,
      `Chassis details: ${values.chassis || "Not provided"}`,
      `Seating capacity: ${values.seating || "Not provided"}`,
      `Quantity of buses: ${values.quantity || "Not provided"}`,
      "",
      values.message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Quotation request: ${typeLabel}`,
    )}&body=${encodeURIComponent(body)}`;

    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        id="quote-form"
        className="flex min-h-[420px] scroll-mt-28 flex-col justify-center rounded-[2rem] border border-line bg-white/[0.02] p-8 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] sm:p-10"
      >
        <h2 className="font-serif text-3xl text-ink">Request ready</h2>
        <p className="mt-4 text-sm leading-6 text-muted">
          Your email client should open with the request addressed to{" "}
          {site.email}. If it does not, email us directly or message us on
          WhatsApp at {site.whatsapp.display}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setValues(emptyForm);
          }}
          className="mt-8 inline-flex w-fit rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-bright"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      onSubmit={onSubmit}
      className="scroll-mt-28 rounded-[2rem] border border-line bg-white/[0.02] p-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] sm:p-10"
      noValidate
    >
      <h2 className="font-serif text-3xl text-ink">Request a quotation</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Share a few details and we will come back with next steps.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <Label>Name</Label>
          <input
            name="name"
            required
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Your full name"
            className={fieldClass}
          />
        </label>
        <label className="block text-sm">
          <Label>Phone</Label>
          <input
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+92 ..."
            className={fieldClass}
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label optional>Email</Label>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@company.com"
            className={fieldClass}
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label>Project type</Label>
          <select
            name="projectType"
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
            className={fieldClass}
          >
            <option value="">Select one</option>
            {projectTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label>Chassis details</Label>
          <input
            name="chassis"
            value={values.chassis}
            onChange={(event) => update("chassis", event.target.value)}
            placeholder="Make, model, wheelbase..."
            className={fieldClass}
          />
        </label>
        <label className="block text-sm">
          <Label>Seating capacity</Label>
          <input
            type="number"
            name="seating"
            min={1}
            inputMode="numeric"
            value={values.seating}
            onChange={(event) => update("seating", event.target.value)}
            placeholder="e.g. 53"
            className={fieldClass}
          />
        </label>
        <label className="block text-sm">
          <Label>Quantity of buses</Label>
          <input
            type="number"
            name="quantity"
            min={1}
            inputMode="numeric"
            value={values.quantity}
            onChange={(event) => update("quantity", event.target.value)}
            placeholder="e.g. 1"
            className={fieldClass}
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label>Message</Label>
          <textarea
            name="message"
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder="Design preferences, routes, timeline..."
            rows={5}
            className={`${fieldClass} resize-y`}
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-brand-bright">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="group mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgb(166_0_2/0.7)] transition hover:bg-brand-bright"
      >
        Request Quotation
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
