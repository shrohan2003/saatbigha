import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { bag, often, wishlist } from '../lib/bag'

const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

beforeEach(() => {
  // 25 December is 10 Poush: winter vegetables are in, mangoes are not.
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-25T12:00:00') })
  bag.set([])
  wishlist.set([])
  often.set('once')
})
afterEach(() => vi.useRealTimers())

describe('store', () => {
  it('weighs a product and puts it in the bag', async () => {
    const user = userEvent.setup()
    open('/products/rui')
    await user.click(screen.getByRole('radio', { name: /Cleaned and cut/ }))
    await user.click(within(screen.getByRole('group', { name: 'Amount of Rui' })).getByRole('button', { name: '1 kg more' }))
    await user.click(screen.getByRole('button', { name: 'Add to bag, ৳840' }))
    expect(bag.get()).toEqual([{ slug: 'rui', prep: 'cut', amount: 2000 }])
    expect(screen.getByRole('link', { name: 'Bag, 1 thing, ৳840' })).toBeInTheDocument()
  })

  it('does not sell mangoes in winter', () => {
    open('/products/mangoes')
    expect(screen.getByText('Back in Joishtho')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Add to bag/ })).toBeNull()
  })

  it('filters the list', async () => {
    const user = userEvent.setup()
    open('/shop')
    await user.click(screen.getByRole('button', { name: 'Pond' }))
    await user.click(screen.getByRole('checkbox', { name: 'Ready this month' }))
    expect(screen.getByText('3 things')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Tengra' })).toBeNull()
  })

  it('fills the bag from the weekly basket', async () => {
    const user = userEvent.setup()
    open('/basket')
    await user.click(screen.getByRole('checkbox', { name: 'Meat' }))
    await user.click(screen.getByRole('button', { name: 'Swap Tomatoes' }))
    const list = within(screen.getByRole('region', { name: 'Your basket' }))
    expect(list.queryByRole('link', { name: 'Duck' })).toBeNull()
    expect(list.getByRole('link', { name: 'Pumpkin' })).toBeInTheDocument()
    await user.click(list.getByRole('button', { name: 'Put it all in my bag' }))
    expect(screen.getByRole('heading', { name: 'Your bag' })).toBeInTheDocument()
    expect(bag.get()).toHaveLength(11)
  })

  it('keeps the focus on a filter after arriving through the menu', async () => {
    const user = userEvent.setup()
    open('/about')
    await user.click(screen.getAllByRole('link', { name: 'Shop' })[0]!)
    const box = screen.getByRole('checkbox', { name: 'Ready this month' })
    await user.click(box)
    expect(box).toHaveFocus()
  })

  it('shows the template message instead of placing an order', async () => {
    const user = userEvent.setup()
    const request = vi.spyOn(globalThis, 'fetch')
    bag.set([{ slug: 'red-lentils', amount: 1000 }, { slug: 'milk', amount: 1000 }])
    open('/checkout')
    await user.click(screen.getByRole('button', { name: 'Confirm order' }))
    expect(screen.getByLabelText('Full name')).toHaveFocus()
    await user.type(screen.getByLabelText('Full name'), 'Test Person')
    await user.type(screen.getByLabelText('Mobile number'), '01712345678')
    await user.type(screen.getByLabelText('Address'), 'House 1, Road 2')
    await user.type(screen.getByLabelText('City or district'), 'Khulna')

    // Milk cannot go outside Dhaka, so it has to leave the bag first.
    await user.click(screen.getByRole('radio', { name: /Outside Dhaka/ }))
    await user.click(screen.getByRole('button', { name: 'Confirm order' }))
    expect(screen.queryByText(/This is just a template/)).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Take it out of my bag' }))
    await user.click(screen.getByRole('button', { name: 'Confirm order' }))

    expect(screen.getByText('This is just a template. You can have one made for your company.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get a store like this' })).toHaveAttribute('href', 'https://shanjidul-rohan.netlify.app/#contact')
    expect(request).not.toHaveBeenCalled()
    expect(JSON.stringify({ ...localStorage })).not.toContain('Test Person')
    await user.click(screen.getByRole('button', { name: 'Continue browsing' }))
    expect(screen.getByRole('heading', { name: 'Everything we grow' })).toBeInTheDocument()
  })

  it('starts at night and remembers day mode', async () => {
    const user = userEvent.setup()
    open('/')
    await user.click(screen.getByRole('button', { name: 'Switch to day mode' }))
    expect(document.documentElement.dataset.mode).toBe('day')
    expect(localStorage.getItem('saatbigha-mode')).toBe('day')
    await user.click(screen.getByRole('button', { name: 'Switch to night mode' }))
    expect(document.documentElement.dataset.mode).toBe('night')
  })
})
