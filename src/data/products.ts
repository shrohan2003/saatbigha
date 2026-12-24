export type Unit = 'kg' | 'litre' | 'piece'
export type Kind = 'rice' | 'dal' | 'vegetable' | 'spice' | 'fruit' | 'fish' | 'egg' | 'meat' | 'milk' | 'mushroom' | 'honey'

export interface Prep {
  id: string
  label: string
  /** Added to the price per kilogram. */
  extra: number
}

export interface Product {
  slug: string
  name: string
  bn: string
  plot: number
  kind: Kind
  /** Taka per kilogram, litre or piece. */
  price: number
  unit: Unit
  /** Smallest amount and the size of one step: grams, millilitres or pieces. */
  step: number
  /** What is left, in the same unit as `step`. */
  stock: number
  /** Weight of one piece, so the weekly basket can count fruit sold by number. */
  pieceGrams?: number
  /** Bangla months (0 = Boishakh) when it is picked. Left out if it is there all year. */
  months?: number[]
  /** Needs a cold box, so it only goes to Dhaka. */
  chilled?: true
  preps?: Prep[]
  summary: string
  story: string
  keep: string
  /** Extra search words. */
  also?: string
  photos: [string, ...string[]]
}

export interface Plot {
  id: number
  slug: string
  name: string
  bn: string
  /** What stands on this bigha. */
  text: string
  photo: string
  alt: string
}

export const plots: Plot[] = [
  { id: 1, slug: 'paddy', name: 'Paddy field', bn: 'ধানখেত', photo: 'paddy', alt: 'A bright green paddy field with palm trees along the far edge', text: 'Two rice crops a year. Aman goes in with the rains and is cut in Ogrohayon, when the whole field turns gold in a week.' },
  { id: 2, slug: 'winter-field', name: 'Winter field', bn: 'রবি খেত', photo: 'mustard', alt: 'Buffaloes pulling a cart past a field of yellow mustard flowers', text: 'Under water in the rains, dry by Kartik. Then lentils, mung and chickpeas go in, with mustard along the edges for the bees.' },
  { id: 3, slug: 'kitchen-garden', name: 'Kitchen garden', bn: 'সবজি বাগান', photo: 'garden', alt: 'Tomatoes, a bunch of carrots and leafy greens packed close together', text: 'Raised beds nearest the house, because they need a visit every day. What is on them changes with the month.' },
  { id: 4, slug: 'orchard', name: 'Orchard', bn: 'ফল বাগান', photo: 'orchard', alt: 'Bunches of green and yellow bananas hanging from bamboo poles', text: 'Mango, papaya, banana and lime. The melons lie between the young trees, where there is still sun on the ground.' },
  { id: 5, slug: 'pond', name: 'Pond', bn: 'পুকুর', photo: 'pond', alt: 'A still pond with tall palm trees reflected in it and mustard flowers on the near bank', text: 'One bigha of water. Katla feed at the top and rui in the middle, so they share the pond without a fight.' },
  { id: 6, slug: 'yard', name: 'Yard', bn: 'উঠান', photo: 'calf', alt: 'A brown cow and her calf grazing side by side', text: 'Hens, ducks and four cows. Everything the other plots throw away gets eaten here, and goes back as manure.' },
  { id: 7, slug: 'mushrooms-and-bees', name: 'Mushroom house and hives', bn: 'মাশরুম ও মৌচাক', photo: 'bee', alt: 'A bee on a mustard flower', text: 'A dark shed stacked with straw bags, and twelve hives along its sunny wall. The quietest corner of the farm.' },
]

const fishPreps: Prep[] = [
  { id: 'whole', label: 'Whole', extra: 0 },
  { id: 'cleaned', label: 'Cleaned', extra: 20 },
  { id: 'cut', label: 'Cleaned and cut', extra: 40 },
]
const meatPreps: Prep[] = [
  { id: 'whole', label: 'Whole, cleaned', extra: 0 },
  { id: 'curry', label: 'Curry cut', extra: 30 },
]

export const products: Product[] = [
  // 1. Paddy field
  { slug: 'chinigura-rice', name: 'Chinigura rice', bn: 'চিনিগুঁড়া চাল', plot: 1, kind: 'rice', price: 160, unit: 'kg', step: 500, stock: 60000, summary: 'Tiny white grains that smell of polao before you even cook them.', story: 'The smallest grain we grow, and the slowest. It stands in the field three weeks longer than our other Aman rice and gives about half as much.', keep: 'Six months in a closed tin.', also: 'polao aromatic biryani chal', photos: ['chinigura-1'] },
  { slug: 'nazirshail-rice', name: 'Nazirshail rice', bn: 'নাজিরশাইল চাল', plot: 1, kind: 'rice', price: 92, unit: 'kg', step: 1000, stock: 240000, summary: 'Everyday rice. Cooks up separate and light, with a soft bite.', story: 'Milled in small batches, so what you get was paddy a few weeks ago, not a year ago.', keep: 'One year in a closed tin.', also: 'chal plain', photos: ['nazirshail-1'] },
  { slug: 'red-aman-rice', name: 'Red Aman rice', bn: 'লাল আমন চাল', plot: 1, kind: 'rice', price: 110, unit: 'kg', step: 1000, stock: 90000, summary: 'Husked but not polished, so the brown coat stays on. Nutty and filling.', story: 'We take off the husk and stop there. It needs ten more minutes on the stove and a little more water than white rice.', keep: 'Three months. The bran has oil in it, so keep it cool.', also: 'brown unpolished lal chal', photos: ['lal-chal-1', 'lal-chal-2'] },
  // 2. Winter field
  { slug: 'red-lentils', name: 'Red lentils', bn: 'মসুর ডাল', plot: 2, kind: 'dal', price: 145, unit: 'kg', step: 500, stock: 80000, summary: 'Split masoor for the dal that is on the table every day.', story: 'Sown in the mud right after the Aman harvest, with no ploughing. Pulled up by hand in Falgun and dried on the yard.', keep: 'One year, dry.', also: 'masoor mosur moshur dal', photos: ['masoor-1'] },
  { slug: 'mung-beans', name: 'Mung beans', bn: 'মুগ ডাল', plot: 2, kind: 'dal', price: 170, unit: 'kg', step: 500, stock: 45000, preps: [{ id: 'raw', label: 'Raw', extra: 0 }, { id: 'roasted', label: 'Dry-roasted', extra: 25 }], summary: 'Whole green mung, raw or already roasted in an iron pan.', story: 'Roasting is what gives bhaja mung dal its smell. We do it over rice husk, a few kilos at a time.', keep: 'One year raw, three months roasted.', also: 'moong green gram dal', photos: ['moong-1', 'moong-2'] },
  { slug: 'chickpeas', name: 'Chickpeas', bn: 'ছোলা', plot: 2, kind: 'dal', price: 125, unit: 'kg', step: 500, stock: 30000, summary: 'Large pale chickpeas. Soak overnight, then boil for forty minutes.', story: 'The deepest roots on the winter field. They find water long after the lentils have given up.', keep: 'One year, dry.', also: 'chhola boot gram iftar', photos: ['chhola-1'] },
  // 3. Kitchen garden
  { slug: 'tomatoes', name: 'Tomatoes', bn: 'টমেটো', plot: 3, kind: 'vegetable', price: 60, unit: 'kg', step: 500, stock: 70000, months: [7, 8, 9, 10, 11], summary: 'Big ribbed tomatoes, picked red. Heavy, juicy and not very pretty.', story: 'Shop tomatoes are picked green so they survive the truck. These ripen on the plant and travel for one night.', keep: 'Four days, out of the fridge.', photos: ['tomato-1', 'tomato-2'] },
  { slug: 'potatoes', name: 'Potatoes', bn: 'আলু', plot: 3, kind: 'vegetable', price: 35, unit: 'kg', step: 1000, stock: 300000, summary: 'Mixed red and white, with the soil still on. It keeps them from sprouting.', story: 'Dug in Magh and Falgun, then kept in sand in the dark shed for the rest of the year.', keep: 'Two months in the dark.', also: 'alu', photos: ['alu-1'] },
  { slug: 'sweet-potatoes', name: 'Sweet potatoes', bn: 'মিষ্টি আলু', plot: 3, kind: 'vegetable', price: 55, unit: 'kg', step: 500, stock: 60000, months: [8, 9, 10, 11], summary: 'Purple skin, pale flesh. Best baked in the ashes of a fire.', story: 'Grown from cuttings on the sandy bed by the canal, where nothing else is happy.', keep: 'Three weeks in a basket.', also: 'mishti alu', photos: ['mishti-alu-1'] },
  { slug: 'carrots', name: 'Carrots', bn: 'গাজর', plot: 3, kind: 'vegetable', price: 60, unit: 'kg', step: 500, stock: 50000, months: [7, 8, 9, 10, 11], summary: 'Slim carrots with the tops on, so you can see how fresh they are.', story: 'We thin the bed in Poush and sell the thinnings first. They are small and the sweetest of the year.', keep: 'Two weeks in the fridge, tops cut off.', also: 'gajor', photos: ['gajor-1', 'gajor-2'] },
  { slug: 'green-beans', name: 'Green beans', bn: 'বরবটি', plot: 3, kind: 'vegetable', price: 80, unit: 'kg', step: 250, stock: 20000, months: [0, 1, 2, 3, 4, 5, 6], summary: 'Long, thin and picked young, before the seeds swell.', story: 'They climb the bamboo that carries the tomatoes in winter. Same poles, other half of the year.', keep: 'Five days in the fridge.', also: 'borboti', photos: ['borboti-1'] },
  { slug: 'pumpkin', name: 'Pumpkin', bn: 'মিষ্টি কুমড়া', plot: 3, kind: 'vegetable', price: 45, unit: 'kg', step: 500, stock: 90000, preps: [{ id: 'whole', label: 'Whole', extra: 0 }, { id: 'piece', label: 'Cut piece', extra: 5 }], summary: 'Small orange pumpkins with dense, sweet flesh.', story: 'The vines run over the roof of the mushroom house. It gets shade, and we get pumpkins.', keep: 'Three months whole, four days cut.', also: 'mishti kumra', photos: ['kumra-1', 'kumra-2'] },
  { slug: 'chillies', name: 'Chillies', bn: 'কাঁচা মরিচ', plot: 3, kind: 'spice', price: 140, unit: 'kg', step: 100, stock: 12000, preps: [{ id: 'mixed', label: 'Mixed', extra: 0 }, { id: 'red', label: 'Red only', extra: 20 }], summary: 'Fresh chillies, picked green and red from the same plants.', story: 'Left on the plant they turn red and a little sweeter. The heat stays the same.', keep: 'Ten days in the fridge, stems off.', also: 'morich hot spicy', photos: ['morich-2', 'morich-1'] },
  { slug: 'garlic', name: 'Garlic', bn: 'রসুন', plot: 3, kind: 'spice', price: 200, unit: 'kg', step: 250, stock: 35000, summary: 'Small local bulbs. More work to peel, and much more taste.', story: 'Planted under straw with no digging, lifted in Choitro and plaited to dry under the roof.', keep: 'Six months, hanging.', also: 'roshun', photos: ['roshun-1', 'roshun-2'] },
  { slug: 'ginger', name: 'Ginger', bn: 'আদা', plot: 3, kind: 'spice', price: 220, unit: 'kg', step: 100, stock: 18000, summary: 'Young roots with thin skin. A spoon is enough to peel them.', story: 'It likes shade, so it grows under the lime trees on the edge of the garden.', keep: 'One month in the fridge.', also: 'ada', photos: ['ada-1'] },
  // 4. Orchard
  { slug: 'mangoes', name: 'Himsagar mangoes', bn: 'হিমসাগর আম', plot: 4, kind: 'fruit', price: 130, unit: 'kg', step: 1000, stock: 150000, months: [1, 2, 3], preps: [{ id: 'now', label: 'Ripe now', extra: 0 }, { id: 'later', label: 'Ripe in 3 days', extra: 0 }], summary: 'No fibre, thin stone, and gone in a few weeks.', story: 'Eleven trees. Each one is picked over four times, because the top ripens a week before the bottom.', keep: 'Three days, not in the fridge.', also: 'aam mango', photos: ['aam-1', 'aam-2'] },
  { slug: 'papaya', name: 'Papaya', bn: 'পেঁপে', plot: 4, kind: 'fruit', price: 90, unit: 'kg', step: 500, stock: 40000, summary: 'Ripe orange papaya. Good at breakfast with a squeeze of lime.', story: 'A papaya tree gives fruit within a year and is tired after three. We plant six new ones every rainy season.', keep: 'Three days in the fridge once ripe.', also: 'pepe', photos: ['pepe-1'] },
  { slug: 'bananas', name: 'Sobri bananas', bn: 'সবরি কলা', plot: 4, kind: 'fruit', price: 9, unit: 'piece', step: 4, stock: 600, pieceGrams: 110, summary: 'Thin skin, a little sour, sold by the hali of four.', story: 'Cut as a whole bunch and hung from bamboo in the shed. We pick off each hand as it turns.', keep: 'Three days. Hang them up.', also: 'kola shobri', photos: ['kola-1'] },
  { slug: 'limes', name: 'Limes', bn: 'কাগজি লেবু', plot: 4, kind: 'spice', price: 8, unit: 'piece', step: 4, stock: 480, summary: 'Kagzi limes, thin as paper and full of juice.', story: 'The hedge around the orchard is lime. It keeps the goats of three neighbours out.', keep: 'Two weeks in the fridge.', also: 'lebu lemon kagzi', photos: ['lebu-1'] },
  { slug: 'watermelon', name: 'Watermelon', bn: 'তরমুজ', plot: 4, kind: 'fruit', price: 60, unit: 'kg', step: 1000, stock: 200000, months: [10, 11, 0], summary: 'Dark red inside. We knock on every one before it leaves.', story: 'It ripens in the driest weeks of the year, when the pond pump runs every evening.', keep: 'Two weeks whole, two days cut.', also: 'tormuj', photos: ['tormuj-1', 'tormuj-2'] },
  // 5. Pond
  { slug: 'rui', name: 'Rui', bn: 'রুই মাছ', plot: 5, kind: 'fish', price: 380, unit: 'kg', step: 1000, stock: 60000, chilled: true, preps: fishPreps, summary: 'Pond rui of one to two kilos, netted the morning it leaves.', story: 'Eighteen months in our own water, on rice bran and mustard cake.', keep: 'One day in the fridge, three months frozen.', also: 'rohu carp', photos: ['rui-1', 'rui-2'] },
  { slug: 'katla', name: 'Katla', bn: 'কাতলা মাছ', plot: 5, kind: 'fish', price: 420, unit: 'kg', step: 1000, stock: 25000, chilled: true, preps: fishPreps, summary: 'Broad and rich, with the big head that everyone wants for muri ghonto.', story: 'It feeds at the surface, so you can watch it eat. The largest ones know the sound of the bucket.', keep: 'One day in the fridge, three months frozen.', also: 'catla carp', photos: ['katla-1'] },
  { slug: 'tengra', name: 'Tengra', bn: 'ট্যাংরা মাছ', plot: 5, kind: 'fish', price: 680, unit: 'kg', step: 250, stock: 8000, chilled: true, months: [2, 3, 4, 5, 6], preps: fishPreps.slice(0, 2), summary: 'Small whiskered catfish with one soft bone. Best in a thin jhol.', story: 'Nobody puts them in the pond. They come up the canal with the first floods.', keep: 'Eat it the same day.', also: 'tangra small fish', photos: ['tangra-1'] },
  { slug: 'small-fish', name: 'Mixed small fish', bn: 'মিশালি ছোট মাছ', plot: 5, kind: 'fish', price: 450, unit: 'kg', step: 250, stock: 9000, chilled: true, months: [5, 6, 7, 8], preps: fishPreps.slice(0, 2), summary: 'Puti, koi and whatever else is in the net. No two bags are the same.', story: 'When the water drops after the rains, we drag the shallow end once a week.', keep: 'Eat it the same day.', also: 'puti koi deshi choto mach', photos: ['deshi-mach-1'] },
  // 6. Yard
  { slug: 'hen-eggs', name: 'Hen eggs', bn: 'মুরগির ডিম', plot: 6, kind: 'egg', price: 14, unit: 'piece', step: 4, stock: 720, summary: 'Laid by hens that walk about. Sold by the hali.', story: 'Around ninety a day in winter and fewer in the heat. We write the date on the carton.', keep: 'Three weeks in the fridge.', also: 'dim', photos: ['dim-1', 'dim-2'] },
  { slug: 'duck-eggs', name: 'Duck eggs', bn: 'হাঁসের ডিম', plot: 6, kind: 'egg', price: 20, unit: 'piece', step: 4, stock: 200, summary: 'Larger, with a deep orange yolk. Try one in a curry.', story: 'Ducks lay before sunrise and hide it well. Finding them is the first job of the day.', keep: 'Three weeks in the fridge.', also: 'hash dim', photos: ['hasher-dim-1', 'hasher-dim-2'] },
  { slug: 'deshi-chicken', name: 'Deshi chicken', bn: 'দেশি মুরগি', plot: 6, kind: 'meat', price: 620, unit: 'kg', step: 1000, stock: 24000, chilled: true, preps: meatPreps, summary: 'Slow-grown, firm and full of flavour. Arrives cleaned, in a cold box.', story: 'Five months in the yard instead of five weeks in a shed. It needs a longer, slower cook.', keep: 'One day in the fridge, three months frozen.', also: 'murgi hen country chicken', photos: ['murgi-1', 'murgi-2'] },
  { slug: 'duck', name: 'Duck', bn: 'হাঁস', plot: 6, kind: 'meat', price: 650, unit: 'kg', step: 1000, stock: 16000, chilled: true, months: [7, 8, 9, 10], preps: meatPreps, summary: 'Winter duck for bhuna and chitoi pitha. Arrives cleaned, in a cold box.', story: 'They fatten on the grain left in the paddy field after the harvest, which is why we only sell them in winter.', keep: 'One day in the fridge, three months frozen.', also: 'hash', photos: ['hash-1', 'hash-2'] },
  { slug: 'milk', name: 'Cow milk', bn: 'গরুর দুধ', plot: 6, kind: 'milk', price: 100, unit: 'litre', step: 500, stock: 30000, chilled: true, summary: 'This morning’s milk, chilled and nothing else. Boil it before you drink it.', story: 'Four cows, about thirty litres a day. The calves drink first.', keep: 'Two days in the fridge.', also: 'dudh', photos: ['dudh-1'] },
  { slug: 'ghee', name: 'Ghee', bn: 'গাওয়া ঘি', plot: 6, kind: 'milk', price: 1700, unit: 'kg', step: 250, stock: 1250, summary: 'Cooked from cream over a low fire until it smells of caramel.', story: 'It takes about twenty-five litres of milk to make one kilo, so there is never much of it.', keep: 'Six months. No fridge needed.', also: 'ghi butter', photos: ['ghee-1'] },
  // 7. Mushroom house and hives
  { slug: 'oyster-mushrooms', name: 'Oyster mushrooms', bn: 'ওয়েস্টার মাশরুম', plot: 7, kind: 'mushroom', price: 380, unit: 'kg', step: 250, stock: 9000, chilled: true, months: [6, 7, 8, 9, 10, 11], summary: 'Grey caps that grow in layers. Tear them, do not cut them.', story: 'They grow on straw from our own paddy. When a bag is finished it goes back to the garden as compost.', keep: 'Three days in a paper bag.', also: 'grey', photos: ['oyster-1'] },
  { slug: 'pink-oyster-mushrooms', name: 'Pink oyster mushrooms', bn: 'গোলাপি মাশরুম', plot: 7, kind: 'mushroom', price: 560, unit: 'kg', step: 250, stock: 4000, chilled: true, months: [0, 1, 2, 3, 4, 5], summary: 'Pink as a shell until it hits the pan. Fry it until the edges are crisp.', story: 'This one likes the heat that stops the grey kind, so the shed is never empty.', keep: 'Two days in a paper bag.', also: 'golapi', photos: ['golapi-1'] },
  { slug: 'enoki-mushrooms', name: 'Enoki mushrooms', bn: 'এনোকি মাশরুম', plot: 7, kind: 'mushroom', price: 900, unit: 'kg', step: 100, stock: 0, chilled: true, summary: 'Long, thin and crunchy. For soup, thirty seconds before you serve it.', story: 'Our newest try, in one corner with a cooler. The first bags sold out.', keep: 'Five days in the fridge.', photos: ['enoki-1', 'enoki-2'] },
  { slug: 'mustard-honey', name: 'Mustard honey', bn: 'সরিষার মধু', plot: 7, kind: 'honey', price: 750, unit: 'kg', step: 250, stock: 40000, summary: 'Light, and quick to set. By Falgun it is as thick as butter.', story: 'The hives face the mustard on the winter field. Six weeks of yellow flowers make the whole year’s honey.', keep: 'For years. If it sets, stand the jar in warm water.', also: 'modhu shorisha', photos: ['modhu-1', 'modhu-2', 'modhu-3'] },
]

const bySlug = new Map(products.map((p) => [p.slug, p]))
export const findProduct = (slug?: string) => (slug ? bySlug.get(slug) : undefined)
export const plotOf = (product: Product) => plots[product.plot - 1]!
