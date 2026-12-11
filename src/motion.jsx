import { m, LazyMotion, domAnimation, useReducedMotion } from 'motion/react'

// Apparition légère d'un titre : fondu et glissement de 10 px, une seule fois.
// Si la personne préfère réduire les animations, le titre s'affiche tel quel.
export function Reveal({ as = 'h2', children, ...props }) {
  const reduit = useReducedMotion()
  const Tag = m[as]
  if (reduit) {
    const Plain = as
    return <Plain {...props}>{children}</Plain>
  }
  return (
    <Tag
      {...props}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {children}
    </Tag>
  )
}

// Bouton ou lien avec un léger agrandissement au survol et un léger enfoncement au clic.
export function Bouton({ className = 'btn', children, ...props }) {
  const reduit = useReducedMotion()
  return (
    <m.a
      className={className}
      whileHover={reduit ? undefined : { scale: 1.03 }}
      whileTap={reduit ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      {...props}
    >
      {children}
    </m.a>
  )
}

// Charge seulement les fonctions de Motion nécessaires (plus léger).
export function Animations({ children }) {
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>
}
