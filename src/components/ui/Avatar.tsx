import { asset } from '@/lib/assets'

type Props = {
  /** Path under /public, resolved against the deployed base path */
  src?: string
  /** Ring follows the surface it sits on; plain = no ring (desktop sidebar) */
  tone: 'on-dark' | 'on-light' | 'plain'
  className?: string
}

/** Round user photo, 40px unless `className` sizes it. Decorative: the user's name is always shown or announced next to it. */
export function Avatar({ src = 'assets/e53c0.png', tone, className = '' }: Props) {
  return <img className={`avatar avatar-${tone} ${className}`.trim()} src={asset(src)} alt="" />
}
