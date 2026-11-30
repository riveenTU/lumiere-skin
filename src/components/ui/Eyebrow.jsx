// Small muted label above a heading ("Our featured products", "Try Our Service").
// Figma text style: H6 Light, Gray 40.
// It's a <p>, not an <h6>: it labels the heading below it and isn't a level
// in the page outline that screen readers navigate by.
export default function Eyebrow({ className = '', children }) {
  return <p className={`font-sans font-light text-h6 text-gray-40 ${className}`}>{children}</p>
}
