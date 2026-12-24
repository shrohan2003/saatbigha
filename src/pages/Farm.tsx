import { Link } from 'react-router'
import { Look } from '../components/Photo'
import { plots, products } from '../data/products'

export const Farm = () => (
  <div className="farm">
    <header className="farm__head">
      <h1>The seven plots</h1>
      <p>A bigha is the land one family used to work with one pair of oxen, about 1,300 square metres. Saat Bigha means seven of them. The farm is made up, but the way it fits together is how small mixed farms in Bangladesh have always worked.</p>
    </header>
    {plots.map((plot) => {
      const grown = products.filter((p) => p.plot === plot.id)
      return (
        <section key={plot.id} className={`farm__plot tone-${plot.id}`}>
          <Look name={plot.photo} alt={plot.alt} sizes="(max-width: 900px) 100vw, 55vw" priority={plot.id === 1} />
          <div>
            <h2><span lang="bn">{plot.bn}</span>{plot.name}</h2>
            <p>{plot.text}</p>
            <p className="farm__grown">{grown.map((p, i) => <span key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link>{i < grown.length - 1 && ', '}</span>)}</p>
          </div>
        </section>
      )
    })}
    <section className="farm__round">
      <h2>Nothing gets thrown away</h2>
      <ol>
        <li>Rice straw goes to the mushroom house.</li>
        <li>Spent mushroom bags go to the kitchen garden.</li>
        <li>Garden leaves go to the ducks and cows.</li>
        <li>Manure feeds the pond and the paddy.</li>
        <li>Pond mud goes under the mango trees.</li>
      </ol>
      <Link className="button" to="/shop">See what it grows</Link>
    </section>
  </div>
)
