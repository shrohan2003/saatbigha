import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { Bag } from './pages/Bag'
import { Basket } from './pages/Basket'
import { Calendar } from './pages/Calendar'
import { Checkout } from './pages/Checkout'
import { Contact } from './pages/Contact'
import { Farm } from './pages/Farm'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ProductPage } from './pages/ProductPage'
import { Saved } from './pages/Saved'
import { Shop } from './pages/Shop'

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="shop" element={<Shop />} />
      <Route path="products/:slug" element={<ProductPage />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="basket" element={<Basket />} />
      <Route path="wishlist" element={<Saved />} />
      <Route path="bag" element={<Bag />} />
      <Route path="checkout" element={<Checkout />} />
      <Route path="about" element={<Farm />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)
