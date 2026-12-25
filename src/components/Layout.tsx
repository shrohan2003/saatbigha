import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router'
import { PORTFOLIO } from '../data/site'
import { bag, totals, wishlist } from '../lib/bag'
import { taka } from '../lib/money'
import { monthAt, useToday } from '../lib/season'
import { pageMeta } from '../meta'
import { Dialog } from './Dialog'
import { Logo } from './Logo'
import { ModeButton } from './ModeButton'
import { Search } from './Search'

const links = [['/shop', 'Shop'], ['/calendar', 'Season calendar'], ['/basket', 'Weekly basket'], ['/about', 'The farm']] as const

export function Layout() {
  const { pathname, search } = useLocation()
  const navigation = useNavigationType()
  const [menu, setMenu] = useState(false)
  const [searching, setSearching] = useState(false)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  const lines = bag.use()
  const saved = wishlist.use().length
  const today = useToday()
  const { subtotal } = totals(lines)

  useEffect(() => setMenu(false), [pathname, search])

  useEffect(() => {
    document.title = pageMeta(pathname).title
    if (first.current) {
      first.current = false
      return
    }
    // Back and forward keep the browser's own scroll position.
    if (navigation !== 'POP') window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
    // Only a new page moves the focus. A filter changes the address too, but must leave the visitor where they are.
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <Link className="header__logo" to="/" aria-label="Saat Bigha home"><Logo /></Link>
        <nav className={menu ? 'header__nav is-open' : 'header__nav'} id="menu" aria-label="Main">
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <NavLink to="/wishlist">Saved{saved > 0 && ` (${saved})`}</NavLink>
          <NavLink to="/contact" className="only-small">Delivery and contact</NavLink>
        </nav>
        <p className="header__today">{today ? `${today.day} ${monthAt(today.month).name}` : ''}</p>
        <ModeButton />
        <button type="button" className="header__tool header__search" aria-label="Search" onClick={() => setSearching(true)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 21 21" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" /></svg>
          <span>Search</span>
        </button>
        <button type="button" className="header__tool only-small" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
        <Link className="header__bag" to="/bag" aria-label={lines.length ? `Bag, ${lines.length} ${lines.length === 1 ? 'thing' : 'things'}, ${taka(subtotal)}` : 'Bag, empty'}>
          <span>Bag</span>{lines.length > 0 && <b key={subtotal}>{taka(subtotal)}</b>}
        </Link>
      </header>

      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>

      <footer className="footer">
        <div className="footer__in">
          <Logo />
          <nav aria-label="Footer">
            {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
            <Link to="/contact">Delivery and contact</Link>
          </nav>
          <p>Saat Bigha is an invented farm. Products, prices and stock are examples, and nothing here can be ordered.</p>
          <p><a href={PORTFOLIO}>Demo store, designed and built by Shanjidul Hasan Rohan</a></p>
        </div>
      </footer>

      <Dialog open={searching} onClose={() => setSearching(false)} title="Search" className="dialog--search">
        <Search onDone={() => setSearching(false)} />
      </Dialog>
    </>
  )
}
