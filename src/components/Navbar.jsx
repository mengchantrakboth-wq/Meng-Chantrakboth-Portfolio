import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = ['home', 'about', 'resume', 'services', 'skills', 'portfolio', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-[100] px-3 pt-2.5 sm:px-5 sm:pt-4">
      <motion.nav
        className={`mx-auto flex max-w-[1080px] flex-wrap items-center gap-x-2 gap-y-1.5 rounded-2xl border bg-nav px-2 py-1.5 backdrop-blur-[20px] transition-[box-shadow,border-color,background] duration-300 lg:flex-nowrap lg:gap-2.5 lg:px-2.5 lg:py-2 ${
          scrolled
            ? 'border-line-strong shadow-[0_20px_46px_-26px_rgba(0,0,0,0.85),0_0_0_1px_rgba(139,147,255,0.08)]'
            : 'border-line shadow-[0_14px_36px_-28px_rgba(0,0,0,0.7)]'
        }`}
        aria-label="Main"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Brand — always first */}
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2 whitespace-nowrap max-lg:order-1 max-lg:mr-auto lg:mr-2"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-[linear-gradient(135deg,#b7c0ff,var(--accent)_45%,var(--accent-2))] font-heading text-[0.8rem] font-bold tracking-[0.01em] text-[#07070b] shadow-[0_6px_16px_-8px_rgba(139,147,255,0.8)]">
            MC
          </span>
          <span className="truncate font-heading text-base font-semibold tracking-[0.01em] text-ink">
            Meng Chantrakboth
          </span>
        </a>

        {/* Links */}
        <ul
          className={`w-full flex-col items-stretch gap-0.5 border-t border-line px-0 pb-1.5 pt-1.5 max-lg:order-3 max-lg:mt-0.5 max-lg:max-h-[70vh] max-lg:overflow-y-auto lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-0.5 lg:border-0 lg:p-0 ${
            open ? 'flex' : 'hidden'
          }`}
        >
          {links.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`relative block rounded-lg px-3.5 py-2.5 font-mono text-[0.9rem] font-medium tracking-[0.03em] transition-[color,background] duration-200 lg:px-2.5 lg:py-1.5 lg:text-[0.8rem] lg:tracking-[0.05em] ${
                  active === id ? 'text-ink' : 'text-muted hover:bg-pill hover:text-ink'
                }`}
                onClick={() => setOpen(false)}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg border border-line bg-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-[1]">{id.toUpperCase()}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-1.5 max-lg:order-2 lg:ml-0.5">
          <ThemeToggle />
          <button
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-[9px] border border-line bg-transparent text-ink transition-colors duration-200 hover:border-accent hover:text-accent lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>
    </header>
  )
}
