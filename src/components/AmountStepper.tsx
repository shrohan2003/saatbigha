import type { Product } from '../data/products'
import { clampAmount, formatAmount } from '../lib/amount'

interface Props {
  product: Product
  amount: number
  onChange: (amount: number) => void
  /** In the bag, going below the smallest amount removes the line. */
  canRemove?: boolean
}

export function AmountStepper({ product, amount, onChange, canRemove }: Props) {
  const { step } = product
  const atTop = clampAmount(product, amount + step) === amount
  return (
    <div className="stepper" role="group" aria-label={`Amount of ${product.name}`}>
      <button type="button" aria-label={`${formatAmount(product.unit, step)} less`} disabled={!canRemove && amount <= step} onClick={() => onChange(amount - step)}>−</button>
      <output aria-live="polite">{formatAmount(product.unit, amount)}</output>
      <button type="button" aria-label={`${formatAmount(product.unit, step)} more`} disabled={atTop} onClick={() => onChange(amount + step)}>+</button>
    </div>
  )
}
