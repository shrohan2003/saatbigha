import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { AmountStepper } from '../components/AmountStepper'
import { Photo } from '../components/Photo'
import { ProductRow } from '../components/ProductRow'
import { SaveButton } from '../components/SaveButton'
import { Scale } from '../components/Scale'
import { SeasonBar } from '../components/SeasonBar'
import { findProduct, plotOf, products, type Product } from '../data/products'
import { costOf, formatAmount } from '../lib/amount'
import { addLine, bag, prepOf } from '../lib/bag'
import { canBuy } from '../lib/basket'
import { taka } from '../lib/money'
import { seasonNote, useToday } from '../lib/season'
import { useUrlState } from '../lib/useUrlState'
import { NotFound } from './NotFound'

const readChoice = (params: URLSearchParams) => ({ as: params.get('as') ?? '' })
const writeChoice = ({ as }: { as: string }) => new URLSearchParams(as && { as })

export function ProductPage() {
  const product = findProduct(useParams().slug)
  // The key gives every product a fresh amount and message.
  return product ? <Details key={product.slug} product={product} /> : <NotFound />
}

function Details({ product }: { product: Product }) {
  const [choice, setChoice] = useUrlState(readChoice, writeChoice)
  const prep = prepOf(product, choice.as)
  const month = useToday()?.month ?? null
  const [amount, setAmount] = useState(product.step)
  const [added, setAdded] = useState(false)
  const plot = plotOf(product)
  const buyable = canBuy(product, month)
  const left = product.stock <= product.step * 10 && product.stock > 0
  const neighbours = products.filter((p) => p.plot === product.plot && p.slug !== product.slug).slice(0, 3)
  const unit = product.unit === 'kg' ? 'kilo' : product.unit

  return (
    <article className="product">
      <div className={`product__photos plot--${plot.id}`}>
        {product.photos.map((name, i) => (
          <Photo key={name} name={name} alt={i ? `${product.name}, another view` : product.name} priority={!i} sizes={i ? '(max-width: 900px) 34vw, 17vw' : '(max-width: 900px) 92vw, 44vw'} />
        ))}
      </div>
      <div className="product__info">
        <p className="product__plot"><Link to={`/shop?plot=${plot.id}`}>{plot.name}</Link></p>
        <h1>{product.name} <span lang="bn">{product.bn}</span></h1>
        <p className="product__summary">{product.summary}</p>
        <p className="product__price"><b>{taka(product.price + (prep?.extra ?? 0))}</b> a {unit}</p>

        {product.preps && (
          <fieldset className="preps">
            <legend>How would you like it?</legend>
            {product.preps.map((p) => (
              <label key={p.id}>
                <input type="radio" name="prep" checked={prep?.id === p.id} onChange={() => { setChoice({ as: p.id }); setAdded(false) }} />
                <span>{p.label}{p.extra > 0 && <small>+{taka(p.extra)}</small>}</span>
              </label>
            ))}
          </fieldset>
        )}

        {buyable ? (
          <div className="weigh">
            {product.unit !== 'piece' && <Scale grams={amount} photo={product.photos[0]} />}
            <div className="weigh__buy">
              <AmountStepper product={product} amount={amount} onChange={(next) => { setAmount(next); setAdded(false) }} />
              <button type="button" className="button" onClick={() => { bag.set(addLine(bag.get(), { slug: product.slug, prep: prep?.id, amount })); setAdded(true) }}>
                Add to bag, {taka(costOf(product, prep?.id, amount))}
              </button>
            </div>
            {product.unit === 'piece' && <p>{amount / 4} hali. One hali is four.</p>}
            {left && <p className="is-low">Only {formatAmount(product.unit, product.stock)} left.</p>}
            <p role="status" className="weigh__done">{added && <>In your bag. <Link to="/bag">Go to bag</Link></>}</p>
          </div>
        ) : (
          <div className="away">
            <p><strong>{seasonNote(product, month)}</strong></p>
            <p>{product.stock < product.step ? 'We will have more after the next batch.' : 'It is not growing right now. Save it, so you can find it when the month comes.'}</p>
          </div>
        )}
        <SaveButton product={product} withText />

        <h2>When it is here</h2>
        <SeasonBar months={product.months} now={month} />
        <h2>From the field</h2>
        <p>{product.story}</p>
        <h2>How to keep it</h2>
        <p>{product.keep}</p>
        <h2>Delivery</h2>
        <p>{product.chilled ? 'Travels in a cold box, so we only bring it to Dhaka.' : 'Goes anywhere in Bangladesh.'}</p>
      </div>
      <section className="product__more">
        <h2>Also from the {plot.name.toLowerCase()}</h2>
        <ul className="rows">{neighbours.map((p) => <ProductRow key={p.slug} product={p} />)}</ul>
      </section>
    </article>
  )
}
