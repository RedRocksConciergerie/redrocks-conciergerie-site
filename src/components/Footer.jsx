import Logo from './Logo'
import { CONTACT, whatsappLink } from '../data/contact'

const NAV = [
  { label: 'Services',  href: '#services'   },
  { label: 'Méthode',   href: '#methode'    },
  { label: 'Tarifs',    href: '#tarifs'     },
  { label: 'Avis',      href: '#temoignages'},
  { label: 'À propos',  href: '#about'      },
  { label: 'Zones',     href: '#zones'      },
  { label: 'FAQ',       href: '#faq'        },
  { label: 'Contact',   href: '#contact'    },
]

const ZONES = ['Nice', 'Cannes', 'Fréjus', 'Saint-Raphaël', 'Sainte-Maxime', 'Saint-Tropez']

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
)

export default function Footer() {
  const year = new Date().getFullYear()
  const wa = whatsappLink()

  return (
    <footer className="bg-anthracite border-t border-white/5" aria-label="Pied de page">
      {/* Corps du footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Logo + tagline */}
        <div className="lg:col-span-1">
          <a href="#hero" aria-label="RedRocks Conciergerie — accueil" className="inline-block mb-5">
            <Logo type="full" variant="white" className="h-12 md:h-14" />
          </a>
          <p className="font-sans font-light text-cream/55 text-sm leading-relaxed">
            Conciergerie privée haut de gamme pour propriétés d'exception sur la Côte d'Azur.
          </p>
          {/* Réseaux sociaux */}
          <div className="flex gap-3 mt-6">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RedRocks Conciergerie sur Instagram"
              className="w-8 h-8 border border-white/15 flex items-center justify-center text-cream/50
                         hover:border-gold hover:text-gold transition-colors duration-300"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-sans text-xs text-gold tracking-widest uppercase mb-5">Navigation</h3>
          <ul className="space-y-3">
            {NAV.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="footer-link inline-block font-sans text-sm text-cream/55 hover:text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Zones */}
        <div>
          <h3 className="font-sans text-xs text-gold tracking-widest uppercase mb-5">Zones desservies</h3>
          <ul className="space-y-3">
            {ZONES.map(zone => (
              <li key={zone} className="font-sans text-sm text-cream/55">{zone}</li>
            ))}
          </ul>
        </div>

        {/* Contact rapide */}
        <div>
          <h3 className="font-sans text-xs text-gold tracking-widest uppercase mb-5">Contact</h3>
          <ul className="space-y-3">
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="footer-link inline-block font-sans text-sm text-cream/55 hover:text-cream break-all"
              >
                {CONTACT.email}
              </a>
            </li>
            {CONTACT.phone && (
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                  className="footer-link inline-block font-sans text-sm text-cream/55 hover:text-cream"
                >
                  {CONTACT.phone}
                </a>
              </li>
            )}
            {wa && (
              <li>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link inline-block font-sans text-sm text-cream/55 hover:text-cream"
                >
                  WhatsApp
                </a>
              </li>
            )}
            <li className="font-sans text-sm text-cream/55">Côte d'Azur, France</li>
          </ul>
          <a href="#contact" className="mt-8 btn-primary inline-block text-xs">
            Estimer mes revenus
          </a>
        </div>

      </div>

      {/* Barre de bas de page */}
      <div className="border-t border-white/5 max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row
                      items-center justify-between gap-3">
        <p className="font-sans text-xs text-cream/30 text-center sm:text-left">
          © {year} RedRocks Conciergerie — Tous droits réservés
          <span className="block mt-1 text-cream/20">
            SAS au capital de 2 000 € · RCS Paris 106 272 347 · 47 rue Vivienne, 75002 Paris
          </span>
        </p>
        <div className="flex gap-6">
          {[
            { label: 'Mentions légales',             href: '/mentions-legales.html' },
            { label: 'Politique de confidentialité', href: '/confidentialite.html'  },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="footer-link inline-block font-sans text-xs text-cream/30 hover:text-cream/60"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
