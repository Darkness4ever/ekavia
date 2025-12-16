import { useState } from 'react'
import { cn } from '../../utils'

interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string
}

export function SkeletonImage({ className, wrapperClassName, onLoad, ...props }: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-charcoal/5', !loaded && 'animate-pulse', wrapperClassName)}>
      <img
        {...props}
        onLoad={(e) => {
          setLoaded(true)
          onLoad?.(e)
        }}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
          className,
        )}
      />
    </div>
  )
}

