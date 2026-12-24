import { findProduct } from './data/products'

const pages: Record<string, [title: string, description: string]> = {
  '/': ['Saat Bigha | Food from one farm, by weight', 'A concept farm shop from Bangladesh. Rice, dal, vegetables, fish, eggs and honey from seven plots, weighed when you order.'],
  '/shop': ['Everything we grow | Saat Bigha', 'All products from the seven plots. Choose the weight, see what is fresh this month and add it to your bag.'],
  '/calendar': ['Season calendar | Saat Bigha', 'What is picked in each month of the Bangla year.'],
  '/basket': ['Weekly basket | Saat Bigha', 'Tell us how many people eat at home and get a basket of what is fresh this week.'],
  '/about': ['The seven plots | Saat Bigha', 'Where the food comes from, one bigha at a time.'],
  '/contact': ['Delivery and contact | Saat Bigha', 'Delivery days, prices and what can travel, with a message form for the demo shop.'],
  '/wishlist': ['Saved | Saat Bigha', 'The things you saved for later.'],
  '/bag': ['Your bag | Saat Bigha', 'What is in your bag and what it costs.'],
  '/checkout': ['Checkout | Saat Bigha', 'A demo checkout. Nothing is sent or stored.'],
}

export function pageMeta(path: string) {
  const image = '/look/share.jpg'
  const product = findProduct(path.match(/^\/products\/([^/]+)$/)?.[1])
  if (product) return { title: `${product.name} | Saat Bigha`, description: product.summary, image }
  const [title, description] = pages[path] ?? ['Page not found | Saat Bigha', 'This page does not exist.']
  return { title, description, image }
}
