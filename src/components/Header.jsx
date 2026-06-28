import { useState, useEffect } from 'react'
import Logo from './Logo'
import { useActiveSection } from '../hooks/useActiveSection'

const NAV_LINKS = [
  { label: 'À propos',   href: '#about'        },
  { label: 'Services',   href: '#services'      },
  { label: 'Zones',      href: '#zones'         },
  { label: 'Tarifs',     href: '#tarifs'        },
  { label: 'Témoignages',href: '#temoignages'   },
]

// Ids des sections suivies pour l'état actif de la navigation (référence stable)
const SECTION_IDS = NAV_LINKS.map(l => l.href.slice(1))

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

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
        {/* Logo — les deux variantes empilées, fondu blanc↔noir au scroll
            (aucun changement de src = aucun flash, aucun décalage de mise en page) */}
        <a href="#hero" aria-label="RedRocks Conciergerie — accueil" className="relative block">
          {/* Variante noire (fond crème après scroll) — en flux, réserve la place */}
          <Logo
            type="full"
            variant="black"
            alt=""
            priority
            className={`h-10 md:h-12 transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
          />
          {/* Variante blanche (hero sombre) — superposée */}
          <Logo
            type="full"
            variant="white"
            alt=""
            priority
            className={`h-10 md:h-12 absolute inset-0 transition-opacity duration-500 ${scrolled ? 'opacity-0' : 'opacity-100'}`}
          />
        </a>

        {/* Navigation desktop */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
          {NAV_LINKS.map(link => {
            const isActive = link.href === `#${active}`
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`nav-link font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                  isActive ? 'is-active' : ''
                } ${
                  scrolled
                    ? `${isActive ? 'text-red-deep' : 'text-anthracite'} hover:text-red-deep`
                    : `${isActive ? 'text-cream' : 'text-cream/90'} hover:text-cream`
                }`}
              >
                {link.label}
              </a>
            )
          })}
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
        <nav className="flex flex-col px-6 py-4 gap-5 border-t border-stone">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              style={{ transitionDelay: menuOpen ? `${80 + i * 55}ms` : '0ms' }}
              className={`font-sans text-sm text-anthracite hover:text-red-deep tracking-widest uppercase
                          transition-all duration-300 ${
                            menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'
                          }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleNavClick}
            style={{ transitionDelay: menuOpen ? `${80 + NAV_LINKS.length * 55}ms` : '0ms' }}
            className={`btn-primary text-center mt-2 transition-all duration-300 ${
              menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'
            }`}
          >
            Nous contacter
          </a>
        </nav>
      </div>
    </header>
  )
}
