import type { ReactNode } from 'react'

/**
 * Desktop redesign icons (24×24 grid, 1.8px rounded strokes, currentColor), taken as-is from the
 * approved design. Desktop only: the mobile screens keep the set in icons.tsx.
 */
type IconProps = { size?: number }

function Icon({ size = 24, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export const DesktopClockIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 6.5V12l3.5 2" />
  </Icon>
)

export const DesktopCalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4.5" width="18" height="17" rx="3" />
    <path d="M3 10h18M8 2.5v4M16 2.5v4" />
  </Icon>
)

export const DesktopDocumentIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M14 2.5H7a2.5 2.5 0 0 0-2.5 2.5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V8z" />
    <path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h7" />
  </Icon>
)

export const DesktopUsersIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="4" />
    <path d="M2 21v-1.500a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V21M16 4.200a4 4 0 0 1 0 7.600M22 21v-1.500a5 5 0 0 0-3.500-4.750" />
  </Icon>
)

export const DesktopMoonIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20.500 14.200A8.700 8.700 0 1 1 9.800 3.500a6.900 6.900 0 0 0 10.700 10.700z" />
  </Icon>
)

/** Drawn for RTL already (the arrow points left, out of the page): no mirroring. */
export const DesktopLogoutIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M14 3.500h4A2.500 2.500 0 0 1 20.500 6v12a2.500 2.500 0 0 1-2.500 2.500h-4M14.500 12h-11M7.500 8l-4 4 4 4" />
  </Icon>
)

export const DesktopPencilIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 0l.5.500a2.100 2.100 0 0 1 0 3L8.500 19z" />
    <path d="M14.500 6l3.500 3.500" />
  </Icon>
)
