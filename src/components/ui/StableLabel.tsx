import type { ReactNode } from 'react'

interface StableLabelProps {
  /** Every localized variant; the label is sized to the widest one. */
  variants: readonly string[]
  children: ReactNode
}

/**
 * Stacks all label variants in the same grid cell so switching language
 * doesn't change the size of a button or other inline UI element.
 */
export function StableLabel({ variants, children }: StableLabelProps) {
  return (
    <span className="inline-grid">
      {variants.map((variant, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap"
        >
          {variant}
        </span>
      ))}
      <span className="col-start-1 row-start-1 whitespace-nowrap">{children}</span>
    </span>
  )
}
