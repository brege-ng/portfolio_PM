import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useScrollSpy } from '../hooks/useScrollSpy'

const LINKS = [
  { id: 'profil', label: 'Profil' },
  { id: 'competences', label: 'Compétences' },
  { id: 'realisations', label: 'Réalisations' },
  { id: 'formation', label: 'Formation' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(LINKS.map((l) => l.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-[90] backdrop-blur-md bg-bg/85 border-b transition-colors duration-300 ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="max-w-wide mx-auto px-7 py-4 flex items-center justify-between gap-5">
        <a href="#top" className="flex items-center gap-2.5 no-underline">
          <span className="w-8 h-8 rounded-lg bg-forest text-raised flex items-center justify-center font-mono font-semibold text-sm">
            BN
          </span>
          <span className="font-display font-semibold text-ink">Brège Ngoulou</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative px-3 py-2 text-sm transition-colors ${
                active === link.id ? 'text-ink' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-3 right-3 -bottom-0.5 h-[1.5px] bg-forest"
                />
              )}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 text-sm px-4 py-2 rounded-full bg-forest text-white hover:bg-forest-strong transition-colors hover:-translate-y-0.5 duration-200"
          >
            Contact
          </a>
        </nav>

        <button
          className="md:hidden w-9 h-9 rounded-lg border border-line flex items-center justify-center text-ink"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 5H16M2 9H16M2 13H16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-b border-line bg-raised"
          >
            <div className="flex flex-col px-7 pb-4">
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="py-3 text-ink-soft"
                >
                  {link.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="py-3 text-forest font-medium">
                Contact
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
