import { useState } from 'react'
import { Link } from 'react-router'
import type { Product } from '../data/products'
import { addLine, bag } from '../lib/bag'
import { canBuy } from '../lib/basket'
import { costOf } from '../lib/amount'
import { taka } from '../lib/money'
import { seasonNote, useToday } from '../lib/season'
import { AmountStepper } from './AmountStepper'
import { Photo } from './Photo'
import { SaveButton } from './SaveButton'

/** One line in a list, like a line in a grocer's book: weigh it and add it without leaving the page. */
export function ProductRow({ product }: { product: Product }) {
  const month = useToday()?.month ?? null
  const [amount, setAmount] = useState(product.step)
  const [added, setAdded] = useState(false)
  const buyable = canBuy(product, month)

  return (
    <li className={buyable ? 'row' : 'row row--away'}>
      <Link to={`/products/${product.slug}`} className="row__photo" tabIndex={-1} aria-hidden="true">
        <Photo name={product.photos[0]} alt="" sizes="(max-width: 700px) 104px, 148px" />
      </Link>
      <div className="row__text">
        <h3><Link to={`/products/${product.slug}`}>{product.name}</Link> <span lang="bn">{product.bn}</span></h3>
        <p>{product.summary}</p>
        <p className="row__season">{seasonNote(product, month) || '\u00a0'}</p>
      </div>
      <p className="row__price"><b>{taka(product.price)}</b> a {product.unit === 'kg' ? 'kilo' : product.unit}</p>
      <div className="row__buy">
        {buyable ? (
          <>
            <AmountStepper product={product} amount={amount} onChange={(next) => { setAmount(next); setAdded(false) }} />
            <button
              type="button"
              className="button"
              aria-label={`Add ${taka(costOf(product, undefined, amount))}, ${product.name}`}
              onClick={() => {
                bag.set(addLine(bag.get(), { slug: product.slug, amount }))
                setAdded(true)
              }}
            >
              {added ? 'Added' : `Add ${taka(costOf(product, undefined, amount))}`}
            </button>
          </>
        ) : (
          <Link className="link" to={`/products/${product.slug}`}>See details</Link>
        )}
        <SaveButton product={product} />
      </div>
    </li>
  )
}
