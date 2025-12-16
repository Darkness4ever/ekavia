import { forwardRef } from 'react'
import { cn } from '../../utils'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'w-full min-h-[120px] rounded-xl border border-charcoal/10 bg-white/80 px-4 py-3 text-sm text-charcoal shadow-inner shadow-white/60 placeholder:text-muted focus-ring',
          className,
        )}
        {...props}
      />
    )
  },
)

Textarea.displayName = 'Textarea'

