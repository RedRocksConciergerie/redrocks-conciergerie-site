import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'À propos',   href: '#about'        },
  { label: 'Services',   href: '#services'      },
  { label: 'Zones',      href: '#zones'         },
  { label: 'Tarifs',     href: '#tarifs'        },
  { label: 'Témoignages',href: '#temoignages'   },
]

export default function Header() {
  const [scrolled,     setScrolled]     = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Ferme le menu mobile au clic sur un lien
  const handleNavClick = () => setMenuOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" aria-label="RedRocks Conciergerie — accueil">
          <img
            src={scrolled ? '/logo-light.svg' : '/logo-dark.svg'}
            alt="RedRocks Conciergerie"
            className="h-10 md:h-12 transition-all duration-500 object-contain"
          />
        </a>

        {/* Navigation desktop */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                scrolled
                  ? 'text-anthracite hover:text-red-deep'
                  : 'text-cream/90 hover:text-cream'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA desktop */}
        <a
          href="#contact"
          className={`hidden md:inline-block px-6 py-2.5 text-xs tracking-widest uppercase font-medium transition-all duration-300 border ${
            scrolled
              ? 'border-red-deep text-red-deep hover:bg-red-deep hover:text-cream'
              : 'border-cream text-cream hover:bg-cream hover:text-anthracite'
          }`}
        >
          Nous contacter
        </a>

        {/* Burger mobile */}
        <button
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block w-6 h-px transition-all duration-300 ${
            scrolled ? 'bg-anthracite' : 'bg-cream'
          } ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-px transition-all duration-300 ${
            scrolled ? 'bg-anthracite' : 'bg-cream'
          } ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px transition-all duration-300 ${
            scrolled ? 'bg-anthracite' : 'bg-cream'
          } ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Menu mobile déroulant */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${
        menuOpen ? 'max-h-screen' : 'max-h-0'
      } bg-cream/98 backdrop-blur-md`}>
        <nav className="flex flex-col px-6 py-4 gap-5 border-t border-red-light/30">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="font-sans text-sm text-anthracite hover:text-red-deep tracking-widest uppercase transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleNavClick}
            className="btn-primary text-center mt-2"
          >
            Nous contacter
          </a>
        </nav>
      </div>
    </header>
  )
}
