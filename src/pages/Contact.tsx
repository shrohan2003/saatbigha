import { useState } from 'react'
import { DELIVERY } from '../lib/bag'
import { taka } from '../lib/money'

export function Contact() {
  const [message, setMessage] = useState('')
  const [state, setState] = useState<'idle' | 'short' | 'done'>('idle')

  return (
    <div className="page contact">
      <h1>Delivery and contact</h1>
      <section>
        <table>
          <thead><tr><th scope="col">Where</th><th scope="col">When</th><th scope="col">Price</th><th scope="col">Free from</th></tr></thead>
          <tbody>
            {Object.values(DELIVERY).map((d) => <tr key={d.label}><th scope="row">{d.label}</th><td>{d.time}</td><td>{taka(d.price)}</td><td>{taka(d.freeFrom)}</td></tr>)}
          </tbody>
        </table>
        <h2>What cannot travel</h2>
        <p>Fish, meat, milk and mushrooms go in a cold box that comes back with the driver, so they only go to Dhaka. Rice, dal, vegetables, fruit, eggs, ghee and honey go everywhere.</p>
        <h2>If something is wrong</h2>
        <p>Tell us the same day and we take it off the bill. You do not have to send a tomato back.</p>
      </section>
      <form noValidate onSubmit={(e) => { e.preventDefault(); setState(message.trim().length < 10 ? 'short' : 'done') }}>
        <h2>Ask the farm</h2>
        {state === 'done' ? (
          <div role="status">
            <p>This is a demo store, so your message was not sent anywhere.</p>
            <button type="button" className="link" onClick={() => { setMessage(''); setState('idle') }}>Write another</button>
          </div>
        ) : (
          <>
            <div className="field">
              <label htmlFor="message">Your question</label>
              <textarea id="message" rows={6} value={message} aria-invalid={state === 'short'} aria-describedby={state === 'short' ? 'message-error' : undefined}
                onChange={(e) => { setMessage(e.target.value); setState('idle') }} />
              {state === 'short' && <em id="message-error">Write at least one short sentence.</em>}
            </div>
            <button type="submit" className="button">Send</button>
          </>
        )}
      </form>
    </div>
  )
}
