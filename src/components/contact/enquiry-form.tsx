"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

const CONTACT_EMAIL = "trends.mastery@gmail.com";
const SITE_URL = "https://trendsmastery-2026.github.io/ebook-website";

const fieldClasses =
  "w-full rounded-sm border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion";
const errorFieldClasses = "border-red-500 focus-visible:outline-red-500";

type FieldName = "name" | "email" | "message";

const REQUIRED_FIELDS: FieldName[] = ["name", "email", "message"];

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function EnquiryForm() {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Partial<Record<FieldName, string>> = {};

    for (const field of REQUIRED_FIELDS) {
      const value = String(data.get(field) ?? "").trim();
      if (!value) {
        nextErrors[field] = "This field is required.";
      }
    }

    const email = String(data.get("email") ?? "").trim();
    if (email && !isValidEmail(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      setErrors(nextErrors);
      const firstInvalid = form.querySelector<HTMLElement>(
        Object.keys(nextErrors)
          .map((name) => `[name="${name}"]`)
          .join(",")
      );
      firstInvalid?.focus();
      return;
    }

    setErrors({});
  }

  return (
    <form
      action={`https://formsubmit.co/${CONTACT_EMAIL}`}
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <input type="hidden" name="_subject" value="New enquiry from Vermilion Press website" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value={`${SITE_URL}/contact/thank-you/`} />
      <input
        type="text"
        name="_honey"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink/80">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            maxLength={120}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${fieldClasses} ${errors.name ? errorFieldClasses : ""}`}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink/80">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            maxLength={254}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${fieldClasses} ${errors.email ? errorFieldClasses : ""}`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="order" className="mb-1.5 block text-sm font-medium text-ink/80">
          Order number <span className="font-normal text-ink/40">(optional)</span>
        </label>
        <input id="order" name="order_number" type="text" maxLength={60} className={fieldClasses} />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink/80">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={4000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldClasses} ${errors.message ? errorFieldClasses : ""}`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit">Send Enquiry &amp; Claim 15%</Button>

      <p className="flex items-center gap-1.5 text-xs text-ink/45">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
        Sent over an encrypted connection. We never sell or share
        your details — see our{" "}
        <a href="/privacy" className="underline hover:text-ink">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
