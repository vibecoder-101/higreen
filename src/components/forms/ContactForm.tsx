"use client";

import { useState, type FormEvent } from "react";
import { contactSchema, fieldErrors, formatContactMessage } from "@/lib/validation";
import { openWhatsApp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/BrandIcons";
import { Field, inputClass } from "./Field";

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setOpened(false);
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    openWhatsApp(formatContactMessage(parsed.data));
    setOpened(true);
  }

  const err = (k: string) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `cf-${k}-error` } : {});

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-6" aria-label="Contact Hi Greens">
      <Field id="cf-name" label="Name" required error={errors.name}>
        <input id="cf-name" name="name" autoComplete="name" className={inputClass} placeholder="Your name" {...err("name")} />
      </Field>
      <Field id="cf-phone" label="Phone number" required error={errors.phone}>
        <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} placeholder="98765 43210" {...err("phone")} />
      </Field>
      <Field id="cf-message" label="Message" required error={errors.message}>
        <textarea id="cf-message" name="message" rows={5} className={cn(inputClass, "resize-y")} placeholder="How can we help?" {...err("message")} />
      </Field>
      <button type="submit" className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 font-medium text-ivory transition-colors hover:bg-botanical">
        <WhatsAppIcon className="text-xl" /> Send via WhatsApp
      </button>
      <p className="text-sm text-muted">This opens WhatsApp with your message prefilled — tap send in WhatsApp to deliver it.</p>
      <p aria-live="polite" className={cn("rounded-2xl bg-leaf/10 px-5 py-4 text-sm text-botanical", !opened && "sr-only")}>
        {opened ? "WhatsApp has been opened with your message. Please tap send in WhatsApp to reach our team." : ""}
      </p>
    </form>
  );
}
