import { USER } from '@/lib/profile'
import { Avatar, IconButton } from '@/components/ui'
import { Brand } from '@/components/Brand'
import { SunIcon } from '@/components/icons'
import { DesktopLogoutIcon, DesktopMoonIcon } from '@/components/desktopIcons'
import { NavSections } from '@/components/NavSections'
import { ThemeToggle } from '@/components/ThemeToggle'

/** Desktop side menu, top to bottom: logo, user, navigation, theme toggle and logout. */
export function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand tone="on-light" />

      <div className="profile">
        <Avatar tone="plain" className="profile-photo" />
        <strong className="profile-name">{USER.fullName}</strong>
        <span className="profile-role">{USER.role}</span>
      </div>

      <nav className="sidebar-nav" aria-label="ניווט ראשי">
        <NavSections tone="dark" />
      </nav>

      <div className="sidebar-actions">
        <ThemeToggle tone="ghost" className="sidebar-action" moonIcon={<DesktopMoonIcon size={22} />} sunIcon={<SunIcon size={22} strokeWidth={1.5} />} />
        <IconButton className="logout sidebar-action" label="התנתק" icon={<DesktopLogoutIcon size={22} />} />
      </div>
    </aside>
  )
}
