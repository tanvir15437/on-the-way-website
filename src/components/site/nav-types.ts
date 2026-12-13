// Plain data passed from the server header to the client nav pieces.
export type NavLink = { label: string; href: string; desc?: string }

export type NavData = {
  label: string
  services: NavLink
  find: NavLink
  howItWorks: NavLink
  safety: NavLink
  fees: NavLink
  faq: NavLink
  about: NavLink
  contact: NavLink
  earn: { label: string; links: NavLink[] }
  login: NavLink
  register: NavLink
  cta: NavLink
  /** For a logged-in member (demo session): their links in the merchant dashboard. */
  account: {
    menu: string
    signedIn: string
    cta: string
    dashboard: string
    logout: string
    loggedOut: string
    welcome: string
    welcomeText: string
    newPost: string
    newPostLabel: string
    links: NavLink[]
  }
  brand: string
  menu: string
  closeMenu: string
}
