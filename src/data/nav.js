// Navbar content. Labels are in normal case: the Navbar makes them uppercase
// with CSS, so screen readers say "Shop", not "S-H-O-P".
// mobile: true = also shown below 1024px (the rest moves into the menu).

export const primaryLinks = [
  { label: 'Shop', href: '#shop', mobile: true },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
]

// Placeholders: this one-page concept site has no account or cart pages.
export const accountLinks = [
  { label: 'Login', href: '#login' },
  { label: 'Cart (0)', href: '#cart', mobile: true, ariaLabel: 'Cart, 0 items' },
]
