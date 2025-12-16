import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Phone, MessageCircle } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Textarea } from '../../components/ui/Textarea'
import { toast } from '../../components/ui/Toast'
import { enquirySchema, type EnquiryFormValues } from './schema'
import { siteInfo } from '../../data/site'

interface EnquiryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const enquiryTypes = [
  { value: 'cake', label: 'Cake' },
  { value: 'bulk', label: 'Bulk' },
  { value: 'general', label: 'General' },
] as const

export function EnquiryModal({ open, onOpenChange }: EnquiryModalProps) {
  const [stage, setStage] = useState<'form' | 'success'>('form')

  const form = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { type: 'cake', name: '', phone: '', message: '' } as EnquiryFormValues,
  })

  const selectedType = form.watch('type')
  const whatsappNumber = (siteInfo.whatsapp ?? siteInfo.phone).replace(/\D/g, '')
  const phoneNumber = siteInfo.phone.replace(/\s/g, '')
  const resetState = () => {
    form.reset({ type: 'cake', name: '', phone: '' } as EnquiryFormValues)
    setStage('form')
  }

  const onSubmit = (data: EnquiryFormValues) => {
    console.info('Enquiry submitted', data)
    toast.success('We received your enquiry. We will respond soon.')
    setStage('success')
  }

  const typeHint = useMemo(() => {
    switch (selectedType) {
      case 'cake':
        return 'Custom cake brief — date, servings, flavour palette.'
      case 'bulk':
        return 'Events, gifting, or studio orders. Share quantities and date.'
      default:
        return 'Questions about the studio, menu, or collaborations.'
    }
  }, [selectedType])

  return (
    <Modal
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v)
        if (!v) resetState()
      }}
      title="Pre-order / Enquiry"
      description="Tell us a little about what you need. The team will call you shortly."
      variant="modal"
    >
      {stage === 'success' ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-primary/20 p-4 text-charcoal">
            <p className="text-lg font-semibold">We’ll get back soon</p>
            <p className="text-sm text-muted">
              Meanwhile, you can WhatsApp or call us for anything urgent.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              variant="secondary"
              className="flex-1"
              onClick={() => window.open(`https://wa.me/${whatsappNumber}`, '_blank')}
            >
              <a>
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="ghost" className="flex-1 border border-charcoal/10">
              <a href={`tel:${phoneNumber}`}>
                <Phone className="h-4 w-4" /> Call us
              </a>
            </Button>
          </div>
          <Button full onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="flex gap-2 rounded-2xl bg-primary/10 p-2">
            {enquiryTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => form.setValue('type', type.value as EnquiryFormValues['type'])}
                className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  selectedType === type.value ? 'bg-surface shadow-card text-charcoal' : 'text-muted'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted">{typeHint}</p>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="enquiry-name">
                Name
              </label>
              <Input id="enquiry-name" placeholder="Your name" {...form.register('name')} />
              {form.formState.errors.name ? (
                <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="enquiry-phone">
                Phone
              </label>
              <Input id="enquiry-phone" placeholder="Phone number" {...form.register('phone')} />
              {form.formState.errors.phone ? (
                <p className="text-xs text-red-500">{form.formState.errors.phone.message}</p>
              ) : null}
            </div>
          </div>

          {selectedType === 'cake' ? (
            <div className="grid gap-3 md:grid-cols-3">
              <Field label="Date needed" htmlFor="enquiry-date" error={form.formState.errors?.dateNeeded?.message}>
                <Input id="enquiry-date" type="date" {...form.register('dateNeeded')} />
              </Field>
              <Field label="Servings" htmlFor="enquiry-servings" error={form.formState.errors?.servings?.message}>
                <Input id="enquiry-servings" placeholder="e.g. 8-10" {...form.register('servings')} />
              </Field>
              <Field
                label="Flavour palette"
                htmlFor="enquiry-flavour"
                error={form.formState.errors?.flavour?.message}
              >
                <Input id="enquiry-flavour" placeholder="Vanilla berry, mocha..." {...form.register('flavour')} />
              </Field>
            </div>
          ) : null}

          {selectedType === 'bulk' ? (
            <div className="grid gap-3 md:grid-cols-3">
              <Field label="Items" htmlFor="enquiry-items" error={form.formState.errors?.items?.message}>
                <Input id="enquiry-items" placeholder="Croissants, quiche..." {...form.register('items')} />
              </Field>
              <Field label="Quantity" htmlFor="enquiry-quantity" error={form.formState.errors?.quantity?.message}>
                <Input id="enquiry-quantity" placeholder="Approx. 40" {...form.register('quantity')} />
              </Field>
              <Field label="Pickup date" htmlFor="enquiry-pickup" error={form.formState.errors?.pickupDate?.message}>
                <Input id="enquiry-pickup" type="date" {...form.register('pickupDate')} />
              </Field>
            </div>
          ) : null}

          {selectedType === 'general' ? (
            <Field label="Message" htmlFor="enquiry-message" error={form.formState.errors?.message?.message}>
              <Textarea id="enquiry-message" placeholder="Tell us what you have in mind" {...form.register('message')} />
            </Field>
          ) : (
            <Field label="Notes (optional)" htmlFor="enquiry-message" error={form.formState.errors?.message?.message}>
              <Textarea
                id="enquiry-message"
                placeholder="Allergens, message on cake, timings"
                {...form.register('message')}
              />
            </Field>
          )}

          <Button type="submit" full>
            Submit enquiry
          </Button>
        </form>
      )}
    </Modal>
  )
}

interface FieldProps {
  label: string
  children: React.ReactNode
  error?: string
  htmlFor?: string
}

function Field({ label, children, error, htmlFor }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  )
}

