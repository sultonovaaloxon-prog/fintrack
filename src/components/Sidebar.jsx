import { NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Bosh sahifa', icon: '▦' },
  { to: '/transactions', label: 'Tranzaksiyalar', icon: '⇅' },
  { to: '/budget', label: 'Byudjet', icon: '◎' },
  { to: '/reports', label: 'Hisobotlar', icon: '▤' },
]

export default function Sidebar() {
  const { search } = useLocation()

  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/logo.svg" alt="" width="32" height="32" />
        <span>FinTrack</span>
      </div>
      <nav>
        {links.map((l) => (
          <NavLink key={l.to} to={{ pathname: l.to, search }} end className="nav-link">
            <span className="nav-icon">{l.icon}</span>
            <span className="nav-label">{l.label}</span>
          </NavLink>
        ))}
      </nav>
      <p className="sidebar-foot">Pulingiz qayerga ketayotganini biling</p>
    </aside>
  )
}
