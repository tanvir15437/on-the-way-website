import Link from "next/link"
import { PillLink } from "@/components/site/kit"
import { Button } from "@/components/ui/button"
import { LanguageSwitch } from "@/components/shared/language-switch"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { HeaderAccount, MemberWelcome } from "./account"
import { DesktopNav } from "./desktop-nav"
import { HeaderShell } from "./header-shell"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"
import type { NavData } from "./nav-types"

export function buildNav(locale: Locale, t: Dictionary): NavData {
  const n = t.nav
  const l = (key: Parameters<typeof href>[1]) => href(locale, key)
  return {
    label: n.label,
    brand: t.common.brand,
    services: { label: n.services, href: l("services") },
    find: { label: n.find, href: l("find") },
    howItWorks: { label: n.howItWorks, href: l("howItWorks") },
    safety: { label: n.safety, href: l("safety") },
    fees: { label: n.fees, href: l("fees") },
    faq: { label: n.faq, href: l("faq") },
    about: { label: n.about, href: l("about") },
    contact: { label: n.contact, href: l("contact") },
    earn: {
      label: n.mobileGroups.earn,
      links: [
        { label: n.becomeWorker, href: l("becomeWorker") },
        { label: n.becomeTraveller, href: l("becomeTraveller") },
        { label: n.postTask, href: l("newTask") },
      ],
    },
    login: { label: n.login, href: l("login") },
    register: { label: n.register, href: l("register") },
    cta: { label: n.cta, href: l("register") },
    account: {
      menu: n.account.menu,
      signedIn: n.account.signedIn,
      cta: n.account.cta,
      dashboard: l("dashboard"),
      logout: n.account.logout,
      loggedOut: n.account.loggedOut,
      welcome: n.account.welcome,
      welcomeText: n.account.welcomeText,
      newPost: l("newPost"),
      newPostLabel: n.account.newPost,
      links: (["dashboard", "myPosts", "myOffers", "messages", "notifications", "wallet"] as const).map((k) => ({ label: n.account[k], href: l(k) })),
    },
    menu: n.menu,
    closeMenu: n.closeMenu,
  }
}

/**
 * Logged-in members (demo session) see their account menu and "Dashboard" in place of Log in and the CTA.
 * Mobile (<768): logo · [EN · Log in · ☰]
 * Tablet (768–1023): logo · [Services · Find · English · CTA · ☰]
 * Desktop (≥1024): logo · [Services · Find · How it works · Safety · English · Log in · CTA]
 * Services and Find are plain links to their pages. The bracketed part sits in a grey pill (reference: Aquora).
 */
export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const nav = buildNav(locale, t)

  return (
    <HeaderShell>
      <a
        href="#main"
        className="sr-only rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        {t.common.skipToContent}
      </a>
      <div className="mx-auto flex h-16 w-full max-w-page items-center gap-2 px-4 sm:px-6 lg:h-20 lg:px-12">
        <Link href={href(locale, "home")} className="mr-1 shrink-0 rounded-lg md:mr-2" aria-label={t.common.brand}>
          <Logo />
        </Link>

        {/* grey pill with the nav and the main action (reference: Aquora).
            Every item: 14px side padding, 16px medium text, 4px apart. */}
        <div className="ml-auto flex items-center gap-1 rounded-full bg-paper p-1 text-ink md:pl-2">
          <DesktopNav nav={nav} />
          <LanguageSwitch
            current={locale}
            label={t.common.switchLanguage}
            shortLabel={t.common.switchLanguageShort}
            className="rounded-full px-3.5 text-16 font-medium has-data-[icon=inline-start]:pl-3.5"
          />
          <HeaderAccount
            nav={nav}
            guest={
              <>
                <Button asChild variant="ghost" className="rounded-full px-3.5 text-16 font-medium md:hidden lg:inline-flex">
                  <Link href={nav.login.href}>{nav.login.label}</Link>
                </Button>
                <PillLink href={nav.cta.href} className="ml-2 hidden md:inline-flex">
                  {nav.cta.label}
                </PillLink>
              </>
            }
          />
          <MobileMenu
            nav={nav}
            languageSwitch={<LanguageSwitch current={locale} label={t.common.switchLanguage} />}
          />
        </div>
      </div>
      <MemberWelcome nav={nav} />
    </HeaderShell>
  )
}
