import { Board } from "@/components/home/board"
import { Earn } from "@/components/home/earn"
import { Faq } from "@/components/home/faq"
import { FinalCta } from "@/components/home/final-cta"
import { HeroCinematic } from "@/components/home/hero-cinematic"
import { HowItWorks } from "@/components/home/how-it-works"
import { Popular } from "@/components/home/popular"
// Services: stacked cards. To go back to the previous accordion, import { Services } from "@/components/home/services" instead.
import { ServicesStack } from "@/components/home/services-stack"
import { Stories } from "@/components/home/stories"
import { Trust } from "@/components/home/trust"
import { StickyCta } from "@/components/site/sticky-cta"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

/**
 * Home. Look follows the Aquora template (white page, ink + vivid green, light grey cards, rounded dark panels).
 * Order follows a first-time visitor's questions:
 * what is it (+ search, popular routes) → what can I do (4 services) → is it real (live board, login-gated) → how →
 * can I trust them → can I earn → what do others say → FAQ → join.
 * Everything that acts (post, message, join) needs an account, so CTAs go to sign up / log in.
 */
export default async function HomePage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const h = t.home

  return (
    <div className="bg-white">
      <HeroCinematic t={h.hero} locale={locale} />
      <Popular t={h.routes} search={h.hero.search} services={t.nav.serviceItems} locale={locale} />
      <ServicesStack t={h.services} locale={locale} />
      <Board t={h.board} services={t.nav.serviceItems} locale={locale} />
      <HowItWorks t={h.how} locale={locale} />
      <Trust t={h.trust} locale={locale} />
      <Earn t={h.earn} locale={locale} />
      <Stories t={h.stories} exampleLabel={t.common.example} />
      <Faq t={h.faq} locale={locale} />
      <FinalCta t={h.finalCta} locale={locale} />
      <StickyCta label={t.nav.cta} href={href(locale, "register")} member={{ label: t.nav.account.cta, href: href(locale, "dashboard") }} />
    </div>
  )
}
