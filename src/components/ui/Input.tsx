import { forwardRef } from 'react'
import { cn } from '../../utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-xl border border-charcoal/10 bg-white/80 px-4 py-2.5 text-sm text-charcoal shadow-inner shadow-white/60 placeholder:text-muted focus-ring',
        className,
      )}
      {...props}
    />
  )
})

Input.displayName = 'Input'

