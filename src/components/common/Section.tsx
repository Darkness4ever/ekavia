import { cn } from '../../utils'

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  kicker?: string
  title?: string
  description?: string
}

export function Section({ kicker, title, description, className, children, ...props }: SectionProps) {
  return (
    <section className={cn('w-full py-12 md:py-16', className)} {...props}>
      {(kicker || title || description) && (
        <header className="mb-8 max-w-3xl space-y-3">
          {kicker ? <p className="text-xs uppercase tracking-[0.2em] text-muted">{kicker}</p> : null}
          {title ? <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2> : null}
          {description ? <p className="text-base text-muted">{description}</p> : null}
        </header>
      )}
      {children}
    </section>
  )
}

