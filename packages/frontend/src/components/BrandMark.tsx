import { cn } from '@/components/ui'

/** The FMS mark: the fleet's truck, on its own, with no tile or background behind it. Decorative; the product name always sits beside it. */
export function BrandMark({ size = 'md', className }: { size?: 'sm' | 'md'; className?: string }) {
  return (
    <img src="/brand/truck-mark.png" alt="" aria-hidden="true" draggable={false} className={cn('shrink-0 select-none', size === 'sm' ? 'w-11' : 'w-14', className)} />
  )
}
