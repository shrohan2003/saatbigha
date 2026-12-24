import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Dialog } from '../components/Dialog'
import { TemplateMessage } from '../components/TemplateMessage'
import { Totals } from '../components/Totals'
import { findProduct } from '../data/products'
import { formatAmount } from '../lib/amount'
import { bag, cannotTravel, DELIVERY, lineCost, OFTEN, often, prepOf, totals, type Zone } from '../lib/bag'
import { inSeason } from '../lib/basket'
import { taka } from '../lib/money'
import { useToday } from '../lib/season'
import { validate, type CheckoutForm, type Errors } from '../lib/validate'

const blank: CheckoutForm = { name: '', phone: '', email: '', address: '', area: '' }
const fields: { key: keyof CheckoutForm; label: string; type?: string; auto: string; optional?: true }[] = [
  { key: 'name', label: 'Full name', auto: 'name' },
  { key: 'phone', label: 'Mobile number', type: 'tel', auto: 'tel' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email', optional: true },
  { key: 'address', label: 'Address', auto: 'street-address' },
  { key: 'area', label: 'City or district', auto: 'address-level2' },
]
const payments = [['cash', 'Cash on delivery', 'Pay when the food arrives'], ['mobile', 'Mobile banking', 'A real store would open the payment app here']] as const

export function Checkout() {
  const lines = bag.use()
  const chosenOften = often.use()
  const month = useToday()?.month ?? null
  const navigate = useNavigate()
  const formRef = useRef<HTMLFormElement>(null)
  // What a visitor types stays in this component. It is never stored or sent.
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
  const [zone, setZone] = useState<Zone>('dhaka')
  const [payment, setPayment] = useState<string>('cash')
  const [done, setDone] = useState(false)
  const sum = totals(lines, zone, chosenOften)
  const stuck = zone === 'outside' ? cannotTravel(lines) : []
  const away = lines.map((l) => findProduct(l.slug)!).filter((p) => !inSeason(p, month))

  if (month === null) return <div className="page"><h1>Checkout</h1><div className="loading" role="status" aria-label="Loading checkout"><i /><i /><i /></div></div>
  if (!lines.length) {
    return (
      <div className="page">
        <h1>Checkout</h1>
        <div className="nothing"><p>There is nothing in your bag yet.</p><Link className="button" to="/shop">See what we grow</Link></div>
      </div>
    )
  }

  const change = (key: keyof CheckoutForm, value: string) => {
    const next = { ...form, [key]: value }
    setForm(next)
    if (tried) setErrors(validate(next))
  }
  const confirm = (event: React.FormEvent) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    setTried(true)
    const bad = fields.find(({ key }) => found[key])
    if (bad) formRef.current?.querySelector<HTMLInputElement>(`#${bad.key}`)?.focus()
    else if (!stuck.length && !away.length) setDone(true)
  }

  return (
    <div className="page checkout">
      <form ref={formRef} noValidate onSubmit={confirm}>
        <h1>Checkout</h1>
        <p>This is a demo. Made-up details are fine: nothing you type is sent or saved.</p>
        <fieldset className="pick">
          <legend>Where is your kitchen?</legend>
          {(Object.keys(DELIVERY) as Zone[]).map((id) => (
            <label key={id}><input type="radio" name="zone" checked={zone === id} onChange={() => setZone(id)} /><span>{DELIVERY[id].label}<small>{DELIVERY[id].time}</small></span><b>{sum.subtotal >= DELIVERY[id].freeFrom ? 'Free' : taka(DELIVERY[id].price)}</b></label>
          ))}
        </fieldset>
        {stuck.length > 0 && (
          <div className="stuck" role="alert">
            <p><strong>{stuck.map((p) => p.name).join(', ')}</strong> {stuck.length === 1 ? 'needs' : 'need'} a cold box, and the courier has none.</p>
            <button type="button" className="link" onClick={() => bag.set(lines.filter((l) => !findProduct(l.slug)!.chilled))}>Take {stuck.length === 1 ? 'it' : 'them'} out of my bag</button>
          </div>
        )}
        {away.length > 0 && <p className="stuck" role="alert">{away.map((p) => p.name).join(', ')} went out of season. <Link to="/bag">Change your bag</Link></p>}
        <fieldset>
          <legend>Who gets it?</legend>
          {fields.map(({ key, label, type = 'text', auto, optional }) => (
            <div key={key} className="field">
              <label htmlFor={key}>{label}{optional && <small> (optional)</small>}</label>
              <input id={key} name={key} type={type} autoComplete={auto} value={form[key]} aria-invalid={!!errors[key]}
                aria-describedby={errors[key] ? `${key}-error` : undefined} onChange={(e) => change(key, e.target.value)} />
              {errors[key] && <em id={`${key}-error`}>{errors[key]}</em>}
            </div>
          ))}
        </fieldset>
        <fieldset className="pick">
          <legend>Payment</legend>
          {payments.map(([id, label, note]) => (
            <label key={id}><input type="radio" name="payment" checked={payment === id} onChange={() => setPayment(id)} /><span>{label}<small>{note}</small></span></label>
          ))}
        </fieldset>
        {Object.keys(errors).length > 0 && <p className="is-error" role="alert">Please fix the marked fields above.</p>}
        <button type="submit" className="button">Confirm order</button>
      </form>

      <aside className="checkout__order" aria-label="Your order">
        <h2>Your order</h2>
        <p>{OFTEN[chosenOften].label}</p>
        <ul>
          {lines.map((l) => {
            const product = findProduct(l.slug)!
            const prep = prepOf(product, l.prep)
            return <li key={l.slug + l.prep}><span>{product.name}<small>{formatAmount(product.unit, l.amount)}{prep && `, ${prep.label.toLowerCase()}`}</small></span><b>{taka(lineCost(l))}</b></li>
          })}
        </ul>
        <Totals sum={sum} where={zone === 'dhaka' ? 'in Dhaka' : 'outside Dhaka'} />
      </aside>
      <Dialog open={done} onClose={() => setDone(false)} title="This is a template" className="dialog--template">
        <TemplateMessage things={lines.length} onContinue={() => { setDone(false); navigate('/shop') }} />
      </Dialog>
    </div>
  )
}
