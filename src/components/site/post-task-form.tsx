"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Info, Lightbulb } from "lucide-react"
import { PillButton } from "@/components/site/kit"
import { BreakdownCard } from "@/components/site/sections"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { previewBreakdown } from "@/lib/money"
import { useSession } from "@/lib/session"
import { describe, Field, fieldClass } from "./form-kit"

type T = Dictionary["postTask"]
type CategoryKey = keyof T["form"]["categories"]

const MIN_PRICE = 50

/** Bangla digits → Latin, so "৪০০" counts as 400. */
const toLatin = (v: string) => v.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))

/**
 * Post a task: kind (pills), title, details, area, date, price, with a live price preview (price + 3%) beside it.
 * Publishing happens in the merchant dashboard: a member goes to its New post page with the form filled in;
 * a guest signs up first and lands there after (?next=). DEMO until the tasks API exists.
 */
export function PostTaskForm({
  t,
  locale,
  popular,
  links,
}: {
  t: T
  locale: Locale
  popular: { label: string; href: string }[]
  links: { newPost: string; register: string }
}) {
  const session = useSession()
  const router = useRouter()
  const f = t.form
  const [price, setPrice] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const amount = Number(toLatin(price))
  const b = amount >= MIN_PRICE ? previewBreakdown(Math.round(amount * 100)) : null

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const errs: Record<string, string> = {}
    if (!data.get("category")) errs.category = f.errors.category
    if (!String(data.get("title")).trim()) errs.title = f.errors.title
    if (!String(data.get("area")).trim()) errs.area = f.errors.area
    if (!(amount >= MIN_PRICE)) errs.price = f.errors.price
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      const el = first === "category" ? document.querySelector<HTMLInputElement>('input[name="category"]') : document.getElementById(`task-${first}`)
      el?.focus()
      return
    }
    const date = String(data.get("date") ?? "")
    const when = date ? new Date(`${date}T00:00`).toLocaleDateString(locale === "bn" ? "bn-BD" : "en-GB", { weekday: "short", day: "numeric", month: "short" }) : ""
    const query = new URLSearchParams({
      from: "web",
      service: data.get("category") === "flat" ? "flat" : "tasks",
      title: String(data.get("title")).trim(),
      details: String(data.get("details") ?? "").trim(),
      where: String(data.get("area")).trim(),
      when,
      price: String(amount),
    })
    const target = `${links.newPost}?${query}`
    // the dashboard is another app: router.push does a full page load for its address
    if (session) return router.push(target)
    // a guest signs up first; the dashboard then opens the filled-in post (same app, so a path is enough)
    const path = new URL(target, window.location.href)
    router.push(`${links.register}?next=${encodeURIComponent(path.pathname + path.search)}`)
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
      <form onSubmit={submit} noValidate className="grid gap-6 rounded-tile border border-line p-6 sm:grid-cols-2 sm:p-8">
        <fieldset
          className="grid gap-3 sm:col-span-2"
          aria-describedby={errors.category ? "task-category-error" : undefined}
        >
          <legend className="text-16 font-medium text-ink">{f.category}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(f.categories) as CategoryKey[]).map((key) => (
              <label
                key={key}
                className="inline-flex min-h-tap cursor-pointer items-center rounded-full border border-line bg-white px-4 text-16 font-medium text-ink transition-colors hover:bg-paper has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ink/20"
              >
                <input type="radio" name="category" value={key} className="sr-only" />
                {f.categories[key]}
              </label>
            ))}
          </div>
          {errors.category && (
            <p id="task-category-error" role="alert" className="text-14 text-danger">
              {errors.category}
            </p>
          )}
        </fieldset>

        <Field id="task-title" label={f.title} error={errors.title} className="sm:col-span-2">
          <input name="title" placeholder={f.titlePlaceholder} className={`${fieldClass} h-12`} {...describe("task-title", errors.title)} />
        </Field>

        <Field id="task-details" label={f.details} className="sm:col-span-2">
          <textarea name="details" rows={4} placeholder={f.detailsPlaceholder} className={`${fieldClass} min-h-28 py-3`} {...describe("task-details")} />
        </Field>

        <Field id="task-area" label={f.area} error={errors.area}>
          <input name="area" placeholder={f.areaPlaceholder} autoComplete="address-level2" className={`${fieldClass} h-12`} {...describe("task-area", errors.area)} />
        </Field>

        <Field id="task-date" label={f.date}>
          <input name="date" type="date" className={`${fieldClass} h-12`} {...describe("task-date")} />
        </Field>

        <Field id="task-price" label={f.price} hint={f.priceHint} error={errors.price} className="sm:col-span-2">
          <input
            name="price"
            inputMode="numeric"
            placeholder="400"
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^\d০-৯]/g, ""))}
            className={`${fieldClass} h-12 tabular-nums`}
            {...describe("task-price", errors.price, f.priceHint)}
          />
        </Field>

        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <PillButton type="submit">{f.submit}</PillButton>
          <p className="flex items-center gap-2 text-14 text-body">
            <Info aria-hidden className="size-4 shrink-0" /> {session ? f.memberNote : f.loginNote}
          </p>
        </div>
      </form>

      <aside className="grid content-start gap-4 lg:sticky lg:top-28 lg:self-start">
        <div aria-live="polite">
          {b ? (
            <BreakdownCard
              title={t.preview.title}
              locale={locale}
              lines={[
                { label: t.preview.price, poisha: b.price },
                { label: t.preview.fee, poisha: b.clientFee, sign: "+" },
              ]}
              total={{ label: t.preview.total, poisha: b.clientPays }}
              note={t.preview.note}
            />
          ) : (
            <div className="rounded-tile bg-paper p-6 sm:p-8">
              <p className="text-20 font-semibold tracking-heading text-ink">{t.preview.title}</p>
              <p className="mt-2 text-16 text-body">{t.preview.empty}</p>
            </div>
          )}
        </div>

        <div className="rounded-tile border border-line p-6">
          <p className="flex items-center gap-2 text-18 font-semibold text-ink">
            <Lightbulb aria-hidden className="size-5" strokeWidth={1.8} /> {t.tips.title}
          </p>
          <ul className="mt-3 grid list-disc gap-1 pl-5 text-16 text-body marker:text-ink">
            {t.tips.items.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>

        <nav aria-label={t.popular} className="rounded-tile border border-line p-6">
          <p className="text-18 font-semibold text-ink">{t.popular}</p>
          <ul className="mt-3 grid gap-1">
            {popular.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex min-h-tap items-center justify-between gap-3 rounded-full px-3 text-16 font-medium text-ink transition-colors hover:bg-paper"
                >
                  {item.label}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  )
}
