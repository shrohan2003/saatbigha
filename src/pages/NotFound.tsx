import { Link } from 'react-router'
import { Look } from '../components/Photo'

export const NotFound = () => (
  <section className="lost">
    <Look name="ducks" sizes="100vw" alt="A crowd of white ducks looking in every direction" priority />
    <div>
      <h1>404. None of us have seen that page</h1>
      <p>The address may be old or mistyped.</p>
      <Link className="button" to="/shop">Back to the shop</Link>
    </div>
  </section>
)
