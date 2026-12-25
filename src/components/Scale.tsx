import { weightsFor } from '../lib/amount'
import { asset } from '../lib/asset'

const SIZES: Record<number, [width: number, height: number]> = { 5000: [46, 40], 2000: [38, 32], 1000: [31, 26], 500: [25, 21], 200: [19, 17], 100: [15, 14], 50: [12, 11] }
const sizeOf = (grams: number) => SIZES[grams]!
const label = (grams: number) => (grams >= 1000 ? `${grams / 1000}` : `${grams}`)

/** A dari-palla: the goods in one pan, iron weights in the other. `key` on the beam restarts the swing. */
export function Scale({ grams, photo }: { grams: number; photo: string }) {
  // Stack the weights in rows of three, heaviest at the bottom.
  const weights = weightsFor(grams).slice(0, 9)
  const rows = [weights.slice(0, 3), weights.slice(3, 6), weights.slice(6, 9)]
  let floor = 176
  const size = Math.min(74, 34 + Math.sqrt(grams) * 0.62)

  return (
    <svg className="scale" viewBox="0 0 420 214" role="img" aria-label={`Balance scale with ${weights.length} ${weights.length === 1 ? 'weight' : 'weights'}`}>
      <path d="M210 14v26" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="210" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="5" />
      <g key={grams} className="scale__beam">
        <path d="M58 46Q210 30 362 46" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
        <path d="m210 40-7 24h14z" fill="#d0202e" />
        {[84, 336].map((x) => (
          <g key={x} className="scale__pan">
            <path d={`M${x} 45 ${x - 72} 176M${x} 45l72 131M${x} 45v131`} stroke="currentColor" strokeWidth="1.500" />
            {x === 84 ? (
              <g>
                <clipPath id="heap"><path d={`M${84 - size} 177Q${84 - size * 0.8} ${177 - size * 0.9} 84 ${177 - size}T${84 + size} 177z`} /></clipPath>
                <image href={asset(`/photos/${photo}-420.avif`)} x="4" y="92" width="160" height="90" preserveAspectRatio="xMidYMid slice" clipPath="url(#heap)" />
              </g>
            ) : (
              rows.map((row, r) => {
                const width = row.reduce((sum, g) => sum + sizeOf(g)[0] + 3, -3)
                let left = 336 - width / 2
                const base = floor
                floor -= row.length ? Math.max(...row.map((g) => sizeOf(g)[1])) + 1 : 0
                return row.map((g, i) => {
                  const [w, h] = sizeOf(g)
                  const at = left
                  left += w + 3
                  return (
                    <g key={`${r}-${i}`}>
                      <path d={`M${at} ${base}v${-h * 0.72}l${w * 0.16} ${-h * 0.28}h${w * 0.68}l${w * 0.16} ${h * 0.28}v${h * 0.72}z`} fill="var(--iron)" />
                      {w > 18 && <text x={at + w / 2} y={base - h * 0.28} textAnchor="middle" fill="#fff" fontSize={w * 0.36} fontWeight="700">{label(g)}</text>}
                    </g>
                  )
                })
              })
            )}
            <path d={`M${x - 78} 176h156q-14 26-78 26t-78-26z`} fill="#b98a3a" />
            <path d={`M${x - 78} 176h156`} stroke="#8a6420" strokeWidth="3" />
          </g>
        ))}
      </g>
    </svg>
  )
}
