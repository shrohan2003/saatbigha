import type { Product } from '../data/products'
import { toggleWish, wishlist } from '../lib/bag'

export function SaveButton({ product, withText }: { product: Product; withText?: boolean }) {
  const saved = wishlist.use().includes(product.slug)
  return (
    <button type="button" className="save" aria-pressed={saved} aria-label={withText ? undefined : `Save ${product.name}`} onClick={() => toggleWish(product.slug)}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20.500S3.500 15.600 3.500 9.300A4.600 4.600 0 0 1 12 6.900a4.600 4.600 0 0 1 8.500 2.400c0 6.300-8.500 11.200-8.500 11.200z" /></svg>
      {withText && (saved ? 'Saved' : 'Save for later')}
    </button>
  )
}
