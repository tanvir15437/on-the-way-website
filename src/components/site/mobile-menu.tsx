"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { MemberSwap, MobileAccount } from "./account"
import type { NavData, NavLink } from "./nav-types"

function MenuLink({ link, className }: { link: NavLink; className?: string }) {
  return (
    <SheetClose asChild>
      <Link
        href={link.href}
        className={cn("flex min-h-tap items-center rounded-lg px-3 text-16 font-medium hover:bg-muted", className)}
      >
        {link.label}
      </Link>
    </SheetClose>
  )
}

/** Mobile + tablet menu (below 1024px). Full width on phones. */
export function MobileMenu({ nav, languageSwitch }: { nav: NavData; languageSwitch: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={nav.menu} className="rounded-full lg:hidden">
          <Menu aria-hidden className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" showCloseButton={false} className="w-full gap-0 overflow-y-auto p-0 sm:max-w-sm">
        <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-popover px-4">
          <SheetTitle className="text-16 font-semibold">{nav.brand}</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label={nav.closeMenu}>
              <X aria-hidden className="size-6" />
            </Button>
          </SheetClose>
        </div>

        <div className="p-4">
          <MemberSwap
            guest={
              <SheetClose asChild>
                <Button asChild size="lg" className="w-full rounded-full bg-ink text-white hover:bg-ink/90">
                  <Link href={nav.cta.href}>{nav.cta.label}</Link>
                </Button>
              </SheetClose>
            }
            member={() => (
              <SheetClose asChild>
                <Button asChild size="lg" className="w-full rounded-full bg-ink text-white hover:bg-ink/90">
                  <Link href={nav.account.dashboard}>{nav.account.cta}</Link>
                </Button>
              </SheetClose>
            )}
          />
        </div>

        <nav aria-label={nav.label} className="px-1 pb-4">
          {[nav.services, nav.find, nav.howItWorks, nav.safety, nav.fees, nav.faq, nav.about, nav.contact].map((l) => (
            <MenuLink key={l.href} link={l} />
          ))}

          <p className="mt-4 px-3 pb-1 text-14 font-medium text-muted-foreground">{nav.earn.label}</p>
          {nav.earn.links.map((l) => (
            <MenuLink key={l.href} link={l} />
          ))}

          <MobileAccount
            nav={nav}
            guest={
              <div className="mt-4 flex items-center gap-2 px-3">
                <SheetClose asChild>
                  <Button asChild variant="outline" className="flex-1">
                    <Link href={nav.login.href}>{nav.login.label}</Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild variant="secondary" className="flex-1">
                    <Link href={nav.register.href}>{nav.register.label}</Link>
                  </Button>
                </SheetClose>
              </div>
            }
          />
          <div className="mt-2 px-1">{languageSwitch}</div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
