import { OFTEN, often, type Often } from '../lib/bag'

export function OftenPick() {
  const chosen = often.use()
  return (
    <fieldset className="often">
      <legend>How often?</legend>
      {(Object.keys(OFTEN) as Often[]).map((id) => (
        <label key={id}>
          <input type="radio" name="often" checked={chosen === id} onChange={() => often.set(id)} />
          <span>{OFTEN[id].label}{OFTEN[id].off > 0 && <small>{Math.round(OFTEN[id].off * 100)}% less</small>}</span>
        </label>
      ))}
    </fieldset>
  )
}
