import { Link, useNavigate } from 'react-router'
import { OftenPick } from '../components/OftenPick'
import { findProduct, type Kind } from '../data/products'
import { formatAmount } from '../lib/amount'
import { addLine, bag, lineCost, OFTEN, often, totals } from '../lib/bag'
import { BASKET_KINDS, candidates, fillBasket, PEOPLE, readPlan, writePlan } from '../lib/basket'
import { taka } from '../lib/money'
import { monthAt, useToday } from '../lib/season'
import { useUrlState } from '../lib/useUrlState'
import { asset } from '../lib/asset'

export function Basket() {
  const [plan, update] = useUrlState(readPlan, writePlan)
  const month = useToday()?.month ?? null
  const navigate = useNavigate()
  const chosenOften = often.use()
  const lines = month === null ? [] : fillBasket(plan, month)
  const sum = totals(lines, 'dhaka', chosenOften)

  const toggle = (kind: Kind) => update({ skip: plan.skip.includes(kind) ? plan.skip.filter((k) => k !== kind) : [...plan.skip, kind] })
  /** True when another product of the same kind could take this one's place. */
  const canSwap = (kind: Kind) => candidates(kind, month!, plan.without).length > lines.filter((l) => findProduct(l.slug)!.kind === kind).length

  const addAll = () => {
    bag.set(lines.reduce(addLine, bag.get()))
    navigate('/bag')
  }

  return (
    <div className="basket">
      <section className="basket__ask">
        <h1>Weekly basket</h1>
        <div className="people" role="group" aria-label="People at home">
          <button type="button" aria-label="One person less" disabled={plan.people <= PEOPLE.min} onClick={() => update({ people: plan.people - 1 })}>−</button>
          <output aria-live="polite">{plan.people} <small>{plan.people === 1 ? 'person' : 'people'}</small></output>
          <button type="button" aria-label="One person more" disabled={plan.people >= PEOPLE.max} onClick={() => update({ people: plan.people + 1 })}>+</button>
        </div>
        <fieldset className="eats">
          <legend>What do you eat?</legend>
          {BASKET_KINDS.map(({ kind, label }) => (
            <label key={kind}><input type="checkbox" checked={!plan.skip.includes(kind)} onChange={() => toggle(kind)} /><span>{label}</span></label>
          ))}
        </fieldset>
        <OftenPick />
      </section>

      <section className="basket__list" aria-label="Your basket" aria-busy={month === null}>
        <h2>{month === null ? 'Picking' : `Ready in ${monthAt(month).name}`}</h2>
        {month !== null && !lines.length && <p>The basket is empty. Tick at least one kind of food.</p>}
        <ul>
          {lines.map((line) => {
            const product = findProduct(line.slug)!
            return (
              <li key={line.slug}>
                <img src={asset(`/photos/${product.photos[0]}-420.avif`)} alt="" width={72} height={72} />
                <span className="basket__name"><Link to={`/products/${line.slug}`}>{product.name}</Link>{formatAmount(product.unit, line.amount)}</span>
                {canSwap(product.kind) && (
                  <button type="button" className="link" aria-label={`Swap ${product.name}`} onClick={() => update({ without: [...plan.without, line.slug] })}>Swap</button>
                )}
                <b>{taka(lineCost(line))}</b>
              </li>
            )
          })}
        </ul>
        {plan.without.length > 0 && <button type="button" className="link" onClick={() => update({ without: [] })}>Bring back what I swapped</button>}
        {lines.length > 0 && (
          <div className="basket__sum">
            <p><b>{taka(sum.subtotal - sum.discount)}</b>{taka(Math.round((sum.subtotal - sum.discount) / plan.people / 7))} a person, a day{sum.discount > 0 && `, with ${Math.round(OFTEN[chosenOften].off * 100)}% off`}</p>
            <button type="button" className="button" onClick={addAll}>Put it all in my bag</button>
          </div>
        )}
      </section>
    </div>
  )
}
