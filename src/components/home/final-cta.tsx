import Image from "next/image"
import { BadgeCheck } from "lucide-react"
import { GhostPillLink, PageContainer, PillLink } from "@/components/site/kit"
import { MemberSwap } from "@/components/site/account"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

/**
 * Light rounded card inside the page width, text left and photo right, so it stands apart from the dark footer below
 * it. A soft green glow lifts the text corner. Dummy city photo.
 */
export function FinalCta({ t, locale }: { t: Dictionary["home"]["finalCta"]; locale: Locale }) {
  return (
    <section aria-labelledby="final-cta-title" className="pb-16 lg:pb-24">
      <PageContainer>
        <div className="relative grid gap-10 overflow-hidden rounded-panel border border-line bg-paper p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_0%_0%,color-mix(in_srgb,var(--vivid)_16%,transparent),transparent_70%)]"
          />
          <div className="relative">
            <h2 id="final-cta-title" className="type-section text-balance text-ink">
              {t.title}
            </h2>
            <p className="mt-5 flex items-center gap-2 text-18 text-body">
              <BadgeCheck aria-hidden className="size-5 shrink-0 text-vivid-deep" /> {t.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MemberSwap
                guest={
                  <>
                    <PillLink href={href(locale, "register")} tone="dark">
                      {t.primary}
                    </PillLink>
                    <GhostPillLink href={href(locale, "login")} tone="light">
                      {t.secondary}
                    </GhostPillLink>
                  </>
                }
                member={
                  <>
                    <PillLink href={href(locale, "dashboard")} tone="dark">
                      {t.memberPrimary}
                    </PillLink>
                    <GhostPillLink href={href(locale, "newPost")} tone="light">
                      {t.memberSecondary}
                    </GhostPillLink>
                  </>
                }
              />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-xl shadow-black/10 lg:aspect-[5/4]">
            <Image src="/images/dummy/city.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
