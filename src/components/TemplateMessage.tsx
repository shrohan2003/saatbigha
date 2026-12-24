import { PORTFOLIO_CONTACT } from '../data/site'

/** Shown instead of placing an order. */
export const TemplateMessage = ({ things, onContinue }: { things: number; onContinue: () => void }) => (
  <div className="template">
    <h2>This is just a template. You can have one made for your company.</h2>
    <p>No order was placed and nothing you typed was sent or saved. The {things === 1 ? 'one thing' : `${things} things`} in your bag can stay in the field.</p>
    <a className="button" href={PORTFOLIO_CONTACT}>Get a store like this</a>
    <button type="button" className="link" onClick={onContinue}>Continue browsing</button>
  </div>
)
