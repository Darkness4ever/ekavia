import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Phone, MapPin, Send } from 'lucide-react'
import { SEO } from '../../components/common/SEO'
import { PageContainer } from '../../components/layout/PageContainer'
import { Section } from '../../components/common/Section'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Textarea } from '../../components/ui/Textarea'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/Accordion'
import { siteInfo } from '../../data/site'
import { toast } from '../../components/ui/Toast'

const visitSchema = z.object({
  name: z.string().min(2, 'Please share your name'),
  phone: z.string().min(8, 'Add a phone number'),
  type: z.enum(['general', 'table', 'cake', 'bulk']),
  message: z.string().min(8, 'Let us know how we can help'),
})

type VisitFormValues = z.infer<typeof visitSchema>

export default function VisitPage() {
  const form = useForm<VisitFormValues>({
    resolver: zodResolver(visitSchema),
    defaultValues: { type: 'general' },
  })

  const onSubmit = (data: VisitFormValues) => {
    console.info('Visit enquiry', data)
    toast.success('Thank you. We will confirm shortly.')
    form.reset({ type: 'general' })
  }

  return (
    <div className="grain min-h-screen">
      <SEO title="Visit Ekaiva | Studio & Bakehouse" description="Plan your visit, hours, FAQs, and enquiry." />
      <PageContainer className="pt-24 pb-16">
        <Section
          kicker="Visit"
          title="Visit the studio"
          description="We are tucked in Jayadev Vihar with warm white walls, lilac highlights, and soft playlists."
          className="pb-8"
        />

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="p-5 space-y-3 md:col-span-2">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted" />
              <div>
                <p className="font-semibold text-charcoal">{siteInfo.address}</p>
                <p className="text-sm text-muted">Jayadev Vihar, Bhubaneswar</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/70 shadow-inner">
              <div className="relative h-52 w-full bg-primary/15">
                <SkeletonMap />
                <a
                  href={siteInfo.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute right-3 top-3 rounded-full bg-surface px-3 py-1 text-xs font-medium text-charcoal shadow-card focus-ring"
                >
                  Open in Maps
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {siteInfo.hours.map((h) => (
                <span key={h.label} className="rounded-xl bg-primary/20 px-3 py-1 text-xs font-medium">
                  {h.label}: {h.time}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="secondary">
                <a href={`tel:${siteInfo.phone}`}>
                  <Phone className="h-4 w-4" /> Call
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a href={siteInfo.mapLink} target="_blank" rel="noreferrer">
                  <MapPin className="h-4 w-4" /> Maps
                </a>
              </Button>
            </div>
            <div className="rounded-2xl bg-primary/15 p-4 text-sm text-muted">
              Studio vibe: airy, calm, softly textured walls, lilac ceramics. Perfect for coffee & conversations.
            </div>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-lg font-semibold">Enquiry form</h3>
            <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <Field label="Name" error={form.formState.errors.name?.message}>
                <Input placeholder="Your name" {...form.register('name')} />
              </Field>
              <Field label="Phone" error={form.formState.errors.phone?.message}>
                <Input placeholder="Phone number" {...form.register('phone')} />
              </Field>
              <Field label="Type" error={form.formState.errors.type?.message}>
                <select
                  {...form.register('type')}
                  className="w-full rounded-xl border border-charcoal/10 bg-white/80 px-4 py-2.5 text-sm focus-ring"
                >
                  <option value="general">General</option>
                  <option value="table">Table</option>
                  <option value="cake">Cake</option>
                  <option value="bulk">Bulk</option>
                </select>
              </Field>
              <Field label="Message" error={form.formState.errors.message?.message}>
                <Textarea placeholder="Tell us what you have in mind" {...form.register('message')} />
              </Field>
              <Button type="submit" full>
                Send enquiry <Send className="h-4 w-4" />
              </Button>
            </form>
          </Card>
        </div>

        <Section kicker="FAQs" className="mt-12">
          <Accordion type="single" collapsible>
            {siteInfo.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>
      </PageContainer>
    </div>
  )
}

interface FieldProps {
  label: string
  error?: string
  children: React.ReactNode
}

function Field({ label, error, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-charcoal">{label}</label>
      {children}
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  )
}

function SkeletonMap() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-surface to-primary/10">
      <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-soft" />
      <div className="absolute inset-6 rounded-3xl border border-white/60" />
    </div>
  )
}

