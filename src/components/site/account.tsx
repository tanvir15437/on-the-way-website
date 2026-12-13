"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronDown, LogOut } from "lucide-react"
import { toast } from "sonner"
import { SheetClose } from "@/components/ui/sheet"
import { logOut, useSession } from "@/lib/session"
import { cn } from "@/lib/utils"
import { PillLink } from "./kit"
import type { NavData } from "./nav-types"

/**
 * Guest or member view of the same spot. DEMO: "member" means the shared session cookie from the
 * merchant dashboard's log in (lib/session). Before hydration everyone sees the guest view, so the
 * static HTML stays the same for all; members get their view a moment later.
 */
export function MemberSwap({ guest, member }: { guest: React.ReactNode; member: React.ReactNode | ((name: string) => React.ReactNode) }) {
  const session = useSession()
  if (!session) return <>{guest}</>
  return <>{typeof member === "function" ? member(session.name) : member}</>
}

/** Slim bar under the header for members: welcome + the dashboard's main links. */
export function MemberWelcome({ nav }: { nav: NavData }) {
  return (
    <MemberSwap
      guest={null}
      member={(name) => (
        <div className="border-b border-line bg-paper">
          <div className="mx-auto flex w-full max-w-page flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-12">
            <Initial name={name} className="size-8 text-14" />
            <p className="min-w-0 flex-1 text-16 text-ink">
              <span className="font-semibold">{nav.account.welcome.replace("{name}", name)}</span>{" "}
              <span className="hidden text-body sm:inline">{nav.account.welcomeText}</span>
            </p>
            <span className="flex flex-wrap gap-2">
              <Link href={nav.account.newPost} className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-14 font-medium text-white hover:opacity-90">
                {nav.account.newPostLabel}
              </Link>
            </span>
          </div>
        </div>
      )}
    />
  )
}

function Initial({ name, className }: { name: string; className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full bg-ink text-16 font-semibold text-white", className)}>
      {name.trim().charAt(0).toUpperCase()}
    </span>
  )
}

function useLogOut(nav: NavData) {
  const router = useRouter()
  return () => {
    logOut()
    toast(nav.account.loggedOut)
    router.refresh()
  }
}

/** Avatar button with the member's links (dashboard, posts, offers …) and log out. Closes on Escape or outside click. */
function AccountMenu({ nav, name }: { nav: NavData; name: string }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const id = useId()
  const out = useLogOut(nav)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("pointerdown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={nav.account.menu}
        onClick={() => setOpen((v) => !v)}
        className="flex h-tap items-center gap-2 rounded-full py-1 pr-3 pl-1 text-16 font-medium text-ink transition-colors hover:bg-muted"
      >
        <Initial name={name} />
        <span className="hidden max-w-32 truncate lg:inline">{name}</span>
        <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div id={id} className="absolute top-full right-0 z-50 mt-2 w-64 rounded-card bg-white p-2 shadow-lg ring-1 ring-black/[0.08]">
          <p className="truncate px-3 py-2 text-14 text-body">{nav.account.signedIn.replace("{name}", name)}</p>
          <ul className="grid">
            {nav.account.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-tap items-center rounded-lg px-3 text-16 font-medium text-ink hover:bg-muted">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              out()
            }}
            className="mt-1 flex min-h-tap w-full items-center gap-2 rounded-lg border-t border-line px-3 text-16 font-medium text-body hover:bg-muted hover:text-ink"
          >
            <LogOut aria-hidden className="size-4" /> {nav.account.logout}
          </button>
        </div>
      )}
    </div>
  )
}

/** Header right side: Log in + CTA for guests; account menu + Dashboard for members. */
export function HeaderAccount({ nav, guest }: { nav: NavData; guest: React.ReactNode }) {
  return (
    <MemberSwap
      guest={guest}
      member={(name) => (
        <>
          <AccountMenu nav={nav} name={name} />
          <PillLink href={nav.account.dashboard} className="ml-2 hidden md:inline-flex">
            {nav.account.cta}
          </PillLink>
        </>
      )}
    />
  )
}

/** Inside the mobile menu sheet: the member's links and log out, or Log in / Sign up. */
export function MobileAccount({ nav, guest }: { nav: NavData; guest: React.ReactNode }) {
  const out = useLogOut(nav)
  return (
    <MemberSwap
      guest={guest}
      member={(name) => (
        <div className="mt-4 rounded-card bg-paper p-2">
          <p className="flex items-center gap-3 px-2 py-2 text-16 font-semibold text-ink">
            <Initial name={name} /> {name}
          </p>
          {nav.account.links.map((l) => (
            <SheetClose asChild key={l.href}>
              <Link href={l.href} className="flex min-h-tap items-center rounded-lg px-3 text-16 font-medium hover:bg-white">
                {l.label}
              </Link>
            </SheetClose>
          ))}
          <SheetClose asChild>
            <button type="button" onClick={out} className="flex min-h-tap w-full items-center gap-2 rounded-lg px-3 text-16 font-medium text-body hover:bg-white hover:text-ink">
              <LogOut aria-hidden className="size-4" /> {nav.account.logout}
            </button>
          </SheetClose>
        </div>
      )}
    />
  )
}
