import { z } from 'zod'

export const enquirySchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('general'),
    name: z.string().min(2, 'Please share your name'),
    phone: z.string().min(8, 'Add a phone number'),
    message: z.string().min(10, 'Tell us a bit more'),
  }),
  z.object({
    type: z.literal('cake'),
    name: z.string().min(2, 'Please share your name'),
    phone: z.string().min(8, 'Add a phone number'),
    dateNeeded: z.string().min(1, 'Date needed'),
    servings: z.string().min(1, 'Servings'),
    flavour: z.string().min(1, 'Preferred flavour'),
    message: z.string().optional(),
  }),
  z.object({
    type: z.literal('bulk'),
    name: z.string().min(2, 'Please share your name'),
    phone: z.string().min(8, 'Add a phone number'),
    items: z.string().min(1, 'Items of interest'),
    quantity: z.string().min(1, 'Quantity estimate'),
    pickupDate: z.string().min(1, 'Pickup date'),
    message: z.string().optional(),
  }),
])

export type EnquiryFormValues = z.infer<typeof enquirySchema>

