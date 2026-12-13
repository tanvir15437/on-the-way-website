"use client"

import { useState } from "react"
import { Check, ChevronDown } from "lucide-react"
import { toast } from "sonner"
import { isValidPhone } from "@/lib/phone"
import { PillButton } from "@/components/site/kit"
import type { Dictionary } from "@/i18n/dictionaries"
import { describe, Field, fieldClass } from "./form-kit"

type T = Dictionary["contactPage"]["form"]

/** Name, phone, topic, message. UI only: nothing is sent until the support API exists. */
export function ContactForm({ t }: { t: T }) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const errs: Record<string, string> = {}
    if (!String(data.get("name")).trim()) errs.name = t.errors.name
    if (!isValidPhone(String(data.get("phone")))) errs.phone = t.errors.phone
    if (String(data.get("message")).trim().length < 5) errs.message = t.errors.message
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    toast(t.demo)
    setSent(true)
  }

  if (sent)
    return (
      <div role="status" className="rounded-tile bg-paper p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-full bg-white text-success ring-1 ring-black/[0.05]">
          <Check aria-hidden className="size-6" />
        </span>
        <h3 className="mt-5 font-display text-32 leading-[1.1] font-semibold text-ink">{t.sentTitle}</h3>
        <p className="mt-2 text-16 text-body">{t.sentDesc}</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 min-h-tap text-16 font-semibold text-ink underline underline-offset-4"
        >
          {t.again}
        </button>
      </div>
    )

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-tile border border-line p-6 sm:grid-cols-2 sm:p-8">
      <Field id="contact-name" label={t.name} error={errors.name}>
        <input name="name" autoComplete="given-name" className={`${fieldClass} h-12`} {...describe("contact-name", errors.name)} />
      </Field>
      <Field id="contact-phone" label={t.phone} hint={t.phoneHint} error={errors.phone}>
        <input
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="01XXXXXXXXX"
          className={`${fieldClass} h-12`}
          {...describe("contact-phone", errors.phone, t.phoneHint)}
        />
      </Field>
      <Field id="contact-topic" label={t.topic} className="sm:col-span-2">
        <div className="relative">
          <select name="topic" className={`${fieldClass} h-12 appearance-none pr-11`} {...describe("contact-topic")}>
            {t.topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink" />
        </div>
      </Field>
      <Field id="contact-message" label={t.message} error={errors.message} className="sm:col-span-2">
        <textarea
          name="message"
          rows={5}
          placeholder={t.messagePlaceholder}
          className={`${fieldClass} min-h-32 py-3`}
          {...describe("contact-message", errors.message)}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <PillButton type="submit">{t.submit}</PillButton>
        <p className="text-14 text-body">{t.demo}</p>
      </div>
    </form>
  )
}
