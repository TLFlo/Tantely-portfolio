'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useCategories } from '@/hooks/useCategories'

interface CategoryNavProps {
  /** Slug de la catégorie active. `null` = "All series" actif. */
  activeSlug?: string | null
  /** Base des liens. La home utilisera "/portfolio/images", le portfolio aussi. */
  basePath?: string
}

export default function CategoryNav({
  activeSlug = null,
  basePath = '/portfolio/images',
}: CategoryNavProps) {
  const { categories, loading } = useCategories()

  if (loading) {
    return (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="h-3 w-20 animate-pulse rounded bg-foreground/10"
          />
        ))}
      </div>
    )
  }

  return (
    <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <NavItem
        href={basePath}
        label="All series"
        isActive={!activeSlug}
      />
      {categories.map((category) => (
        <NavItem
          key={category.id}
          href={`${basePath}?category=${category.slug}`}
          label={category.name}
          isActive={activeSlug === category.slug}
        />
      ))}
    </nav>
  )
}

/**
 * Un lien individuel : underline animée au hover, et état permanent quand actif.
 * Inspiré des menus éditoriaux : pas de fond, juste un trait sous le texte.
 */
function NavItem({
  href,
  label,
  isActive,
}: {
  href: string
  label: string
  isActive: boolean
}) {
  return (
    <Link
      href={href}
      className={[
        'group relative inline-block py-1',
        'text-[11px] uppercase tracking-[0.22em]',
        'transition-colors duration-300',
        isActive
          ? 'text-foreground'
          : 'text-foreground/50 hover:text-foreground',
      ].join(' ')}
    >
      {label}

      {/* Underline qui se déploie de gauche à droite au hover */}
      <span
        aria-hidden
        className={[
          'absolute bottom-0 left-0 h-px w-full bg-foreground/40',
          'origin-left transition-transform duration-300 ease-out',
          isActive
            ? 'scale-x-100'                    // actif : toujours visible
            : 'scale-x-0 group-hover:scale-x-100', // sinon : apparaît au hover
        ].join(' ')}
      />
    </Link>
  )
}