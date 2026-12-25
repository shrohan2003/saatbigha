import { asset } from '../lib/asset'

interface Props {
  name: string
  alt: string
  sizes: string
  className?: string
  /** Set on the first photo a visitor sees, so it loads straight away. */
  priority?: boolean
}

const loading = (priority?: boolean) => ({ loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined, decoding: 'async' }) as const

/** Product photos are all square and saved in three widths. */
export const Photo = ({ name, alt, sizes, className, priority }: Props) => (
  <img
    className={className}
    src={asset(`/photos/${name}-840.avif`)}
    srcSet={[420, 840, 1100].map((w) => `${asset(`/photos/${name}-${w}.avif`)} ${w}w`).join(', ')}
    sizes={sizes}
    width={840}
    height={840}
    alt={alt}
    {...loading(priority)}
  />
)

/** Wide photos in /public/look. CSS decides how they are cropped. */
export const Look = ({ name, alt, sizes, className, priority }: Props) => (
  <img
    className={className}
    src={asset(`/look/${name}-1100.avif`)}
    srcSet={[640, 1100, 1800].map((w) => `${asset(`/look/${name}-${w}.avif`)} ${w}w`).join(', ')}
    sizes={sizes}
    width={1100}
    height={733}
    alt={alt}
    {...loading(priority)}
  />
)
