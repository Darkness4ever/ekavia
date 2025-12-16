import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils'

interface AccordionProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root> {}

function Accordion(props: AccordionProps) {
  return <AccordionPrimitive.Root {...props} />
}

const AccordionItem = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>) => (
  <AccordionPrimitive.Item
    className={cn(
      'mb-3 overflow-hidden rounded-2xl border border-charcoal/10 bg-surface shadow-card',
      className,
    )}
    {...props}
  />
)

const AccordionTrigger = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>) => (
  <AccordionPrimitive.Header>
    <AccordionPrimitive.Trigger
      className={cn(
        'group flex w-full items-center justify-between px-4 py-3 text-left text-base font-medium text-charcoal',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
)

const AccordionContent = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>) => (
  <AccordionPrimitive.Content
    className={cn('px-4 pb-4 text-sm text-muted data-[state=closed]:animate-slideUp', className)}
    {...props}
  >
    {children}
  </AccordionPrimitive.Content>
)

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

