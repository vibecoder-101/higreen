"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { businessEnquirySchema, fieldErrors, formatBusinessMessage } from "@/lib/validation";
import { openWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";
import { Field, inputClass } from "./Field";

type Inquiry = "B2B Supply" | "Franchise";

export function BusinessEnquiryForm({ defaultType }: { defaultType?: Inquiry }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [type, setType] = useState<Inquiry | "">(defaultType ?? "");
  const [opened, setOpened] = useState(false);

  // Preselect the inquiry type from CTAs linking to #enquiry-b2b / #enquiry-franchise
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#enquiry-b2b") setType("B2B Supply");
      if (window.location.hash === "#enquiry-franchise") setType("Franchise");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = businessEnquirySchema.safeParse({ ...data, inquiryType: type || undefined });
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setOpened(false);
      const first = Object.keys(errs)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    openWhatsApp(formatBusinessMessage(parsed.data));
    setOpened(true);
  }

  const err = (k: string) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `be-${k}-error` } : {});

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-6" aria-label="Business enquiry">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="be-name" label="Full name" required error={errors.name}>
          <input id="be-name" name="name" autoComplete="name" className={inputClass} placeholder="Your full name" {...err("name")} />
        </Field>
        <Field id="be-phone" label="Phone number" required error={errors.phone}>
          <input id="be-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} placeholder="98765 43210" {...err("phone")} />
        </Field>
      </div>
      <Field id="be-business" label="Business name" error={errors.business}>
        <input id="be-business" name="business" autoComplete="organization" className={inputClass} placeholder="Restaurant, hotel, store…" {...err("business")} />
      </Field>
      <fieldset aria-describedby={errors.inquiryType ? "be-inquiryType-error" : undefined}>
        <legend className="mb-2 text-sm font-medium text-forest">
          Inquiry type<span className="text-leaf" aria-hidden="true"> *</span>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {(["B2B Supply", "Franchise"] as const).map((t) => (
            <label
              key={t}
              className={cn(
                "flex min-h-13 cursor-pointer items-center justify-center rounded-2xl border px-4 py-3.5 text-center font-medium transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-leaf/25",
                type === t ? "border-forest bg-forest text-ivory" : "border-forest/15 bg-white text-forest hover:border-forest/50",
                errors.inquiryType && "border-red-700/60"
              )}
            >
              <input type="radio" name="inquiryType" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
        <p id="be-inquiryType-error" role={errors.inquiryType ? "alert" : undefined} className={cn("text-sm text-red-800", errors.inquiryType ? "mt-2" : "sr-only")}>
          {errors.inquiryType ?? ""}
        </p>
      </fieldset>
      <Field id="be-message" label="Requirements / Message" required error={errors.message}>
        <textarea id="be-message" name="message" rows={5} className={cn(inputClass, "resize-y")} placeholder="Tell us about the produce, quantities or franchise details you're interested in." {...err("message")} />
      </Field>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">Submitting opens WhatsApp with your enquiry prefilled. Your message is sent only when you tap send in WhatsApp.</p>
        <button type="submit" className="group inline-flex min-h-13 shrink-0 items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 font-medium text-ivory transition-colors hover:bg-botanical">
          <WhatsAppIcon className="text-xl" /> Continue on WhatsApp
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      <p aria-live="polite" className={cn("rounded-2xl bg-leaf/10 px-5 py-4 text-sm text-botanical", !opened && "sr-only")}>
        {opened ? "WhatsApp has been opened with your enquiry. Please review it and tap send to deliver it to Hi Greens." : ""}
      </p>
    </form>
  );
}
