import { useEffect, useState } from 'react'

/**
 * Renvoie l'id de la section actuellement visible (scrollspy).
 * Utilise une fine bande d'observation près du haut du viewport :
 * la section qui la traverse devient « active ». Aucun écouteur de scroll
 * (performant), et compatible mobile.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = ids
      .map(id => document.getElementById(id))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      // Bande d'observation ~ entre 35 % et 45 % du haut de l'écran
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [ids])

  return active
}
