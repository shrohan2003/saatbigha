# Saat Bigha

A demo farm shop. *Saat bigha* means seven bighas, a traditional measure of land in Bangladesh, and the whole site is organised as seven plots of land: a paddy field, a winter field, a kitchen garden, an orchard, a pond, a yard, and a mushroom house with beehives.

**Live:** https://shrohan2003.github.io/saatbigha/ (also at https://saatbigha.netlify.app)

![Home page](docs/home.jpg)

| Weighing a product | Season calendar | Phone |
| --- | --- | --- |
| ![Product](docs/product.jpg) | ![Calendar](docs/calendar.jpg) | ![Phone](docs/phone.jpg) |

Saat Bigha is a concept project and an invented farm, not a real shop. Checkout works from start to finish, but confirming shows a message instead of placing an order. Nothing typed into the form is sent or stored.

## What it does

- **Buy by weight.** Every product has its own step, from 100 g of chillies to a hali of four eggs. On the product page an old balance scale shows the amount in iron weights.
- **Seasons that matter.** The site knows today's Bangla date. Products that are out of season cannot be bought, and say which month they come back.
- **Season calendar** for the twelve months of the Bangla year.
- **Weekly basket.** Choose how many people eat at home and what they do not eat. The basket fills itself with what is in season, and anything can be swapped.
- **Delivery rules.** Fish, meat, milk and mushrooms need a cold box, so checkout will not send them outside Dhaka.
- 34 products, search in English and Bangla, filters, sorting and a saved list.
- **Night on the farm.** Night mode is the default: the plots lie under the moon, with a few fireflies. Day mode is one click away in the header, and the choice is saved.

## Main decisions

**Amounts are whole numbers.** Grams, millilitres and pieces are stored as integers, so 0.1 + 0.2 problems cannot happen. They are only turned into "1.5 kg" when shown.

**The Bangla date is calculated, not fetched.** `src/lib/season.ts` holds the calendar used in Bangladesh since 2019. It only stores the day each month starts, so leap years need no special case. Tests check it against national days such as 21 February and 16 December.

**Pages are prerendered without a date.** The HTML is made at build time, so it cannot know what month a visitor will see it in. Seasonal parts keep their space empty and fill in when the page starts, which avoids both wrong information and jumping content.

**The weekly basket is a list of needs, not a list of products.** It starts from what one person eats in a week and picks products for each need, shortest season first. A test runs it for all twelve months, so no month can end up with an empty basket.

**The plots are drawn with CSS.** Each field is a small repeating SVG tile. The map is a normal list of links in a grid, so it works with a keyboard and rearranges itself on phones.

## Structure

```
src/data        products and plots
src/lib         season, amounts, bag, basket, filters, saved state
src/components  shared parts, including the map and the scale
src/pages       one file per page
src/test        season, bag, basket, filter and checkout tests
scripts         prerendering
```

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev        # development
npm test           # tests
npm run build      # production build in dist/
npm run preview    # view the build
```

## Credits

Every photo is listed with its source, photographer and licence in [PHOTOS.md](PHOTOS.md). Many were taken in Bangladesh and shared on Wikimedia Commons. Typefaces: [Baloo Da 2](https://github.com/EkType/Baloo2) and [Hind Siliguri](https://github.com/itfoundry/hind-siliguri), both under the SIL Open Font License.

Designed and built by [Shanjidul Hasan Rohan](https://shanjidul-rohan.netlify.app/). Code under the MIT licence.
