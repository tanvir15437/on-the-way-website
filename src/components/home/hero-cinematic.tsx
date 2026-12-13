import { BadgeCheck, CircleCheck, MessageCircle, Route } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { HeroSlides } from "@/components/home/hero-slides"
import { GhostPillLink, PageContainer, PillLink } from "@/components/site/kit"
import { MemberSwap } from "@/components/site/account"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

type T = Dictionary["home"]["hero"]

const proofPeople: DummyPerson[] = ["woman1", "man1", "man3"]

/** Title with its ending in green ("…going your way."). Falls back to plain text if the accent does not match. */
function Title({ title, accent }: { title: string; accent: string }) {
  if (!accent || !title.endsWith(accent)) return <>{title}</>
  return (
    <>
      {title.slice(0, -accent.length)}
      <span className="text-vivid-deep">{accent}</span>
    </>
  )
}

/**
 * Hero (reference: user's cleaning-service screenshot): a light grey rounded card.
 * Left: title, text, buttons, then a dark trip card and two check pills.
 * Right: photos that change one after another, with a white proof card on top.
 */
export function HeroCinematic({ t, locale }: { t: T; locale: Locale }) {
  const c = t.card
  return (
    <section id="hero" aria-labelledby="hero-title" className="px-2 pt-2 sm:px-4 lg:px-6">
      <div className="rounded-panel bg-paper py-10 sm:py-12 lg:pt-28 lg:pb-14">
        <PageContainer className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-stretch lg:gap-14">
          {/* left */}
          <div className="flex flex-col justify-center">
            <h1 id="hero-title" className="type-hero text-balance text-ink">
              <Title title={t.title} accent={t.titleAccent} />
            </h1>
            <p className="mt-6 max-w-xl text-18 text-body">{t.subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MemberSwap
                guest={
                  <PillLink href={href(locale, "register")} tone="vivid">
                    {t.ctaPrimary}
                  </PillLink>
                }
                member={
                  <PillLink href={href(locale, "newPost")} tone="vivid">
                    {t.memberCta}
                  </PillLink>
                }
              />
              <GhostPillLink href={href(locale, "howItWorks")}>{t.ctaSecondary}</GhostPillLink>
            </div>

            <div className="mt-12 flex flex-col gap-4 lg:mt-14 xl:flex-row xl:items-center">
              {/* dark trip card (sample) */}
              <div aria-hidden className="flex items-center gap-4 rounded-card bg-ink px-6 py-5 text-white xl:min-w-0 xl:flex-1">
                <Route className="size-8 shrink-0 text-ink-muted" strokeWidth={1.6} />
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-14 text-ink-muted">
                    {c.name} <BadgeCheck className="size-4 text-ink-muted" /> {c.verified}
                  </p>
                  <p className="text-24 leading-tight font-semibold">{c.route}</p>
                  <p className="mt-1 text-14 text-ink-muted">{c.time}</p>
                  <p className="text-14 text-ink-muted">{c.note}</p>
                </div>
              </div>
              {/* check pills */}
              <ul className="flex shrink-0 flex-wrap gap-2 xl:flex-col">
                {[t.badge, c.seats].map((label) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2.5 self-start rounded-full bg-white py-1.5 pr-4 pl-1.5 text-14 font-medium whitespace-nowrap text-ink"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-paper-strong">
                      <CircleCheck aria-hidden className="size-4" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* right: changing photos */}
          <HeroSlides
            labels={{ pause: t.pause, play: t.play }}
            className="aspect-[4/5] rounded-tile sm:aspect-[5/4] lg:aspect-auto lg:min-h-[34rem]"
          >
            {/* reply toast, top right */}
            <div
              aria-hidden
              className="absolute top-4 right-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full bg-white/90 py-1.5 pr-4 pl-1.5 text-14 text-ink shadow-lg shadow-black/10 backdrop-blur sm:top-5 sm:right-5"
            >
              <AvatarPhoto who="man3" size={28} />
              <MessageCircle className="size-4 shrink-0 text-body" />
              <span className="shrink-0 font-semibold">{c.messageFrom}:</span>
              <span className="truncate text-body">{c.message}</span>
            </div>

            {/* proof card, bottom right */}
            <div className="absolute right-4 bottom-20 left-4 rounded-card bg-white p-5 text-ink shadow-xl shadow-black/10 sm:right-5 sm:bottom-5 sm:left-auto sm:w-72">
              <div className="flex items-center justify-between gap-3">
                <BadgeCheck aria-hidden className="size-9 text-ink" strokeWidth={1.6} />
                <div aria-hidden className="flex -space-x-2">
                  {proofPeople.map((p) => (
                    <AvatarPhoto key={p} who={p} size={36} className="border-2 border-white" />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-16 font-medium">{t.proof}</p>
            </div>
          </HeroSlides>
        </PageContainer>
      </div>
    </section>
  )
}
