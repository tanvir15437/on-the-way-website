"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { BadgeCheck } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { CheckCircle, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import { serviceVisuals } from "@/config/services"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["services"]

/** One look per service, so each card reads clearly when it lands on the one before. */
const themes: Record<ServiceKey, { card: string; sub: string; chip: string; pill: "dark" | "light"; check: "light" | "dark" }> = {
  send: { card: "bg-ink text-white", sub: "text-ink-muted", chip: "bg-white/10 text-white", pill: "light", check: "dark" },
  ride: { card: "bg-paper text-ink", sub: "text-body", chip: "bg-white text-ink", pill: "dark", check: "light" },
  tasks: { card: "bg-vivid-button text-white", sub: "text-white", chip: "bg-white/15 text-white", pill: "light", check: "dark" },
  flat: { card: "bg-white text-ink ring-1 ring-line", sub: "text-body", chip: "bg-paper text-ink", pill: "dark", check: "light" },
}

/**
 * Scroll effects, written to CSS variables so React never re-renders on scroll:
 * - `--cover` on each card (0 → 1): how far the next card has slid over it. The card darkens (its width
 *   stays the same, so the stacked edges line up).
 * - `--enter` on each card (0 → 1): how far it has risen into place. Its photo settles from a slight zoom.
 * Desktop only (the stack is sticky there); with reduced motion nothing moves.
 */
function useStack() {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = list.current
    if (!el) return
    const desktop = window.matchMedia("(min-width: 64rem)")
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0

    const update = () => {
      frame = 0
      const header = document.querySelector("header")
      el.style.setProperty("--hh", `${header?.offsetHeight ?? 80}px`)
      // the cards only (the list ends with an empty spacer)
      const cards = (Array.from(el.children) as HTMLElement[]).filter((c) => c.querySelector("article"))
      const off = !desktop.matches || calm.matches
      cards.forEach((card, i) => {
        if (off) {
          card.style.setProperty("--cover", "0")
          card.style.setProperty("--enter", "1")
          return
        }
        const top = parseFloat(getComputedStyle(card).top) || 0
        const box = card.getBoundingClientRect()
        const enter = 1 - Math.min(Math.max((box.top - top) / window.innerHeight, 0), 1)
        card.style.setProperty("--enter", enter.toFixed(3))
        const next = cards[i + 1]
        if (!next) return card.style.setProperty("--cover", "0")
        const nextTop = parseFloat(getComputedStyle(next).top) || 0
        const gap = next.getBoundingClientRect().top - nextTop
        card.style.setProperty("--cover", Math.min(Math.max(1 - gap / box.height, 0), 1).toFixed(3))
      })
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", queue, { passive: true })
    window.addEventListener("resize", queue)
    desktop.addEventListener("change", queue)
    calm.addEventListener("change", queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
      desktop.removeEventListener("change", queue)
      calm.removeEventListener("change", queue)
    }
  }, [])

  return list
}

/**
 * Services as a stack of cards: on desktop each card sticks under the header, and the next one slides
 * up over it while the one below darkens. All cards keep the same width. Phones and tablets show the cards one after another.
 * (Previous design, a scroll-driven accordion: ./services.tsx.)
 */
export function ServicesStack({ t, locale }: { t: T; locale: Locale }) {
  const list = useStack()
  const total = serviceKeys.length

  return (
    <section id="services" aria-labelledby="services-title" className="py-12 lg:pt-8 lg:pb-4">
      <PageContainer>
        <HomeHeading id="services-title" kicker={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <ol ref={list} className="mt-12 grid gap-5 [--hh:80px] lg:mt-14 lg:gap-10">
          {serviceKeys.map((key, i) => {
            const item = t.items[key]
            const Icon = navIcons[key]
            const v = serviceVisuals[key]
            const th = themes[key]
            return (
              <li
                key={key}
                // sticky under the header, each card a step lower so the edges of the ones behind stay visible
                style={{ "--i": i, "--n": total } as React.CSSProperties}
// A sticky card is held only while the list goes on. Each card's box ends at the same line (front cards
                // sit lower, so they get less padding), so all four let go together, after the spacer below.
                className="lg:sticky lg:top-[calc(var(--hh)+1.5rem+var(--i)*1.25rem)] lg:pb-[calc((var(--n)-1-var(--i))*1.25rem)]"
              >
                <article
                  className={cn(
                    "relative grid overflow-hidden rounded-panel lg:h-[min(calc(100svh-var(--hh)-8rem),36rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]",
                    th.card,
                  )}
                >
                  {/* text */}
                  <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                    <div className="flex items-center justify-between gap-3">
                      <span className={cn("grid size-12 place-items-center rounded-full", th.chip)}>
                        <Icon aria-hidden className="size-5.5" />
                      </span>
                      <span className={cn("font-display text-18 tabular-nums", th.sub)}>
                        {formatNumber(i + 1, locale).padStart(2, formatNumber(0, locale))} / {formatNumber(total, locale).padStart(2, formatNumber(0, locale))}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-32 leading-[1.05] font-semibold tracking-heading text-balance lg:mt-auto lg:text-48">{item.title}</h3>
                    <p className={cn("mt-4 max-w-md text-16 lg:text-18", th.sub)}>{item.desc}</p>
                    <ul className="mt-6 grid gap-3">
                      {item.points.map((p) => (
                        <li key={p} className="flex items-center gap-3 text-16">
                          <CheckCircle tone={th.check} /> {p}
                        </li>
                      ))}
                    </ul>
                    <PillLink href={href(locale, key)} tone={th.pill} className="mt-8 w-fit">
                      {item.cta}
                    </PillLink>
                  </div>

                  {/* photo with a sample post */}
                  <div className="relative m-2 mt-0 h-64 overflow-hidden rounded-tile sm:h-80 lg:m-3 lg:ml-0 lg:h-auto">
                    <Image
                      src={v.photo}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 55vw, 95vw"
                      className="object-cover lg:[transform:scale(calc(1.12-var(--enter,1)*0.12))]"
                    />
                    <div aria-hidden className="absolute right-3 bottom-3 left-3 flex items-center gap-3 rounded-card bg-white p-3 text-ink shadow-lg shadow-black/10 sm:right-auto sm:w-96 sm:max-w-[calc(100%-1.5rem)]">
                      <AvatarPhoto who={v.who} size={40} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-14 font-semibold">{item.post.title}</p>
                        <p className="flex min-w-0 items-center gap-1 text-12 text-body">
                          <BadgeCheck className="size-3.5 shrink-0 text-ink" />
                          <span className="truncate">
                            {item.post.name} · {item.post.meta}
                          </span>
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-paper px-2.5 py-1 text-12 font-medium">{item.post.tag}</span>
                    </div>
                  </div>

                  {/* darkens as the next card covers this one */}
                  <span aria-hidden className="pointer-events-none absolute inset-0 hidden bg-ink opacity-[calc(var(--cover,0)*0.45)] lg:block" />
                </article>
              </li>
            )
          })}
          {/* scroll room: the last card lands, the full stack rests a moment, then it leaves */}
          <li aria-hidden className="hidden h-[min(40svh,20rem)] lg:block" />
        </ol>
      </PageContainer>
    </section>
  )
}
