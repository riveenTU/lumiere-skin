import ArrowRight from '../../assets/icons/arrow-right.svg?react'

// Shared by both variants and sizes: layout, font weight, motion, focus ring.
// Corners are square in Figma, so there is no rounded-* class.
const base =
  'inline-flex items-center justify-center font-normal transition-colors duration-300 ease-calm focus-visible:outline-2 focus-visible:outline-offset-2'

// Lookup maps: class names must be written out in full so Tailwind can find them.
const sizes = {
  md: 'h-13 px-8 gap-2.5 text-body-m',
  lg: 'h-18 px-8 gap-5 text-body-xxl',
}

const variants = {
  outline:
    'border border-gray-100 text-gray-100 ' +
    'hover:bg-gray-100 hover:text-gray-0 ' +
    'active:bg-primary-pressed active:border-primary-pressed active:text-gray-0'+
    'focus-visible:outline-gray-100',
  light:
    'bg-gray-0 text-gray-100 ' +
    'hover:bg-primary-surface ' +
    'active:bg-primary-border ' +
    'focus-visible:outline-gray-0',
}

// A link if it has an href (it goes somewhere), otherwise a <button> (it does something).
export default function Button({
  variant = 'outline',
  size = 'md',
  arrow = false,
  href,
  className = '',
  children,
  ...rest
}) {
  const Tag = href ? 'a' : 'button'

  // Default <button> to type="button" so it never submits a form by accident.
  // Passing type="submit" through ...rest still overrides it.
  const elementProps = href ? { href } : { type: 'button' }

  return (
    <Tag
      {...elementProps}
      {...rest}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
      {/* Decorative: the label already says what the button does */}
      {arrow && <ArrowRight aria-hidden="true" className="shrink-0" />}
    </Tag>
  )
}
