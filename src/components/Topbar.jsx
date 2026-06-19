import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

const NAV = [
  { to: '/servicios',  label: 'Servicios' },
  { to: '/brandbook',  label: 'Brand Book' },
  { to: '/proceso',    label: 'Proceso' },
]

export default function Topbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`sticky top-0 z-50 h-[60px] flex items-center justify-between px-6 md:px-10 transition-colors ${
      scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-cm-divider' : 'bg-transparent'
    }`}>
      <NavLink to="/" className="flex items-center flex-shrink-0">
        <img src="/logo-horizontal.png" alt="Cimoves" className="h-6 w-auto" />
      </NavLink>

      <div className="flex items-center gap-6">
        {NAV.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `hidden md:inline text-[14px] transition-colors whitespace-nowrap ${
                isActive ? 'font-medium text-cm-soft' : 'font-normal text-cm-mute hover:text-cm-soft'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
        <a
          href="https://wa.me/"
          className="inline-flex items-center gap-2 h-9 px-4 rounded-cm-pill bg-cm-purple text-white text-[13px] font-medium shadow-cm-glow hover:bg-cm-purple-hover transition-colors"
        >
          <i className="fa-solid fa-arrow-right text-[11px]"></i>
          Hablemos
        </a>
      </div>
    </nav>
  )
}
