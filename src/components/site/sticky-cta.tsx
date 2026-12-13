"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useSession } from "@/lib/session"
import { cn } from "@/lib/utils"

/**
 * Phones only. Appears after the hero scrolls away, hides again at the footer,
 * so the main action stays under the thumb without covering the footer links.
 */
export function StickyCta({
  label,
  href,
  member,
  heroId = "hero",
}: {
  label: string
  href: string
  /** What a logged-in member (demo session) sees instead, e.g. the dashboard. */
  member?: { label: string; href: string }
  heroId?: string
}) {
  const session = useSession()
  const cta = session && member ? member : { label, href }
  const [pastHero, setPastHero] = useState(false)
  const [atFooter, setAtFooter] = useState(false)

  useEffect(() => {
    const hero = document.getElementById(heroId)
    const footer = document.getElementById("site-footer")
    const observers: IntersectionObserver[] = []
    if (hero) {
      const o = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting))
      o.observe(hero)
      observers.push(o)
    }
    if (footer) {
      const o = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting))
      o.observe(footer)
      observers.push(o)
    }
    return () => observers.forEach((o) => o.disconnect())
  }, [heroId])

  const visible = pastHero && !atFooter

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-(--duration-base) ease-(--ease-calm) md:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <Button asChild size="lg" className="w-full rounded-full bg-ink text-white hover:bg-ink/90" tabIndex={visible ? 0 : -1}>
        <Link href={cta.href}>{cta.label}</Link>
      </Button>
    </div>
  )
}
