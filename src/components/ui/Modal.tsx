import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../utils'

type ModalVariant = 'modal' | 'sheet'

interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: React.ReactNode
  variant?: ModalVariant
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  variant = 'modal',
}: ModalProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: variant === 'sheet' ? 40 : 16, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: variant === 'sheet' ? 30 : 12, scale: 0.98 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                className={cn(
                  'fixed inset-0 z-[60] flex p-4 md:p-8',
                  variant === 'sheet' ? 'items-end md:items-center justify-center' : 'items-center justify-center',
                )}
              >
                <div
                  className={cn(
                    'w-full max-w-3xl rounded-2xl bg-surface p-6 shadow-soft md:p-7 max-h-[90vh] md:max-h-[82vh] overflow-y-auto overscroll-contain backdrop-blur-lg',
                    variant === 'sheet'
                      ? 'rounded-t-3xl md:rounded-2xl pb-[calc(2rem+env(safe-area-inset-bottom))] md:pb-8'
                      : '',
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      {title ? (
                        <Dialog.Title className="text-xl font-semibold tracking-tight">{title}</Dialog.Title>
                      ) : null}
                      {description ? (
                        <Dialog.Description className="text-sm text-muted">{description}</Dialog.Description>
                      ) : null}
                    </div>
                    <Dialog.Close asChild>
                      <button
                        aria-label="Close"
                        className="rounded-full border border-charcoal/10 p-2 text-muted transition hover:bg-primary/10 focus-ring"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <div className="mt-4">{children}</div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  )
}

