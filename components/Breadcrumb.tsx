import Link from "next/link"

interface BreadcrumbProps {
  items: { label: string; href?: string }[]
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-2">
      <ol className="flex flex-wrap items-center gap-2 text-xs  tracking-[0.18em] text-foreground/80">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  scroll={false}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "text-foreground/100" : ""}>
                  {item.label}
                </span>
              )}
              {!isLast && <span className="text-foreground/80">&gt;</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}