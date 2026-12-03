import Eyebrow from './Eyebrow'

// Visual style for each Figma heading style, chosen with the `size` prop.
// Kept separate from the tag (`as`) so the look never forces a heading level.
const headingStyles = {
  h1: 'font-heading font-light text-h1 text-gray-100',
  h2: 'font-heading font-light text-h2 text-gray-100',
  h3: 'font-heading font-normal text-h3 text-gray-100',
  h5: 'font-heading font-light text-h5 text-gray-100',
  h6: 'font-sans font-light text-h6 text-gray-100',
}

const alignments = {
  left: 'items-start text-left',
  center: 'items-center text-center',
}

// Eyebrow (optional) + heading.
// `as`    = the HTML tag, chosen for the page outline (usually h2 for a section).
// `size`  = which Figma heading style it looks like.
// `align` = left or centre; applies to both the eyebrow and the heading.
export default function SectionHeading({
  eyebrow,
  as: Tag = 'h2',
  size = 'h2',
  align = 'left',
  className = '',
  children,
}) {
  return (
    <div className={`flex flex-col gap-4 ${alignments[align]} ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag className={headingStyles[size]}>{children}</Tag>
    </div>
  )
}
