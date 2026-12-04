import Container from '../ui/Container'
import Logo from '../../assets/icons/logo.svg?react'
import MenuIcon from '../../assets/icons/menu.svg?react'
import { primaryLinks, accountLinks } from '../../data/nav'

// Over-hero variant: sits on top of the hero, so the text is light (gray-0).
// The colour is set once on <header>; the logo and links use currentColor.
// Full links from lg (1024px); below that, Shop + Cart + the menu button.
// Tablet reasoning: docs/decisions.md.

const linkClass =
  'text-body-m font-normal uppercase underline-offset-4 hover:underline ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-0'

// Renders one group of links as <li> items.
function NavLinks({ links }) {
  return links.map((link) => (
    <li key={link.href} className={link.mobile ? undefined : 'hidden lg:block'}>
      <a href={link.href} aria-label={link.ariaLabel} className={linkClass}>
        {link.label}
      </a>
    </li>
  ))
}

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 text-gray-0">
      <Container className="flex h-17 items-center justify-between lg:h-21">
        {/* "#top" scrolls to the top of the page even without an element with that id */}
        <a href="#top" aria-label="Velvety home" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-0">
          <Logo aria-hidden="true" className="h-9 w-28 lg:h-11 lg:w-34.25" />
        </a>

        {/* min-w-0 lets the spacer shrink instead of the nav overflowing */}
        <nav aria-label="Main" className="flex min-w-0 items-center gap-4 lg:gap-0">
          <ul className="flex gap-4 lg:gap-12">
            <NavLinks links={primaryLinks} />
          </ul>

          {/* 164px between the groups at 1440, shrinks to 48px if space runs short */}
          <span aria-hidden="true" className="hidden w-41 min-w-12 shrink lg:block" />

          <ul className="flex gap-4 lg:gap-12">
            <NavLinks links={accountLinks} />
          </ul>

          {/* Static for now: the MobileMenu wires this up in Phase 4 */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded="false"
            className="rounded-full bg-gray-0 text-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-0 lg:hidden"
          >
            <MenuIcon aria-hidden="true" className="size-8" />
          </button>
        </nav>
      </Container>
    </header>
  )
}
