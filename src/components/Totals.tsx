import type { totals } from '../lib/bag'
import { taka } from '../lib/money'

export const Totals = ({ sum, where }: { sum: ReturnType<typeof totals>; where: string }) => (
  <dl className="totals">
    <div><dt>Food</dt><dd>{taka(sum.subtotal)}</dd></div>
    {sum.discount > 0 && <div><dt>Regular order</dt><dd>−{taka(sum.discount)}</dd></div>}
    <div><dt>Delivery {where}</dt><dd>{sum.delivery ? taka(sum.delivery) : 'Free'}</dd></div>
    <div className="totals__sum"><dt>Total</dt><dd>{taka(sum.total)}</dd></div>
  </dl>
)
