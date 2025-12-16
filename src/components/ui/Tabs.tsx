import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '../../utils'

interface TabsProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> {}

function Tabs(props: TabsProps) {
  return <TabsPrimitive.Root {...props} />
}

const TabsList = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List
    className={cn(
      'flex w-full gap-2 overflow-x-auto rounded-2xl bg-surface/80 p-1 shadow-inner shadow-white/40',
      className,
    )}
    {...props}
  />
)

const TabsTrigger = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger
    className={cn(
      'whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium text-muted transition hover:text-charcoal data-[state=active]:bg-primary/20 data-[state=active]:text-charcoal',
      className,
    )}
    {...props}
  />
)

const TabsContent = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>) => (
  <TabsPrimitive.Content className={cn('mt-4', className)} {...props} />
)

export { Tabs, TabsList, TabsTrigger, TabsContent }

