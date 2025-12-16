import { type SiteInfo } from '../types'

export const siteInfo: SiteInfo = {
  phone: '+91-98765-43210',
  whatsapp: '+91-98765-43210',
  email: 'hello@ekaiva.in',
  address: 'Ekaiva Bakehouse, Jayadev Vihar, Bhubaneswar, Odisha',
  mapLink: 'https://maps.app.goo.gl/wdKePlaceholder',
  instagram: 'https://instagram.com/ekaiva.bakehouse',
  hours: [
    { label: 'Weekdays', time: '8:00 AM – 9:00 PM' },
    { label: 'Weekends', time: '8:00 AM – 10:00 PM' },
  ],
  faqs: [
    {
      question: 'Do you take custom cake pre-orders?',
      answer: 'Yes, we craft bespoke cakes with 48 hours notice. Start from the enquiry form.',
    },
    {
      question: 'Is seating available?',
      answer: 'Our studio has cozy seating for intimate catchups and tastings.',
    },
    {
      question: 'Are there eggless options?',
      answer: 'Many signatures are eggless. Use the filter on the Menu page to see them quickly.',
    },
  ],
  testimonials: [
    {
      quote: 'A calm haven in the city — the pastries taste like slow mornings.',
      name: 'Sahana M.',
      title: 'Design Lead, Bengaluru',
    },
    {
      quote: 'Their team remembers your story. The lavender honey cake is a ritual now.',
      name: 'Dev P.',
      title: 'Founder, Bhubaneswar',
    },
  ],
  signaturePicks: [
    {
      id: 'lavender-honey',
      name: 'Lavender Honey Cake',
      description: 'Lilac cream, wild honey drizzle, pressed florals.',
      image:
        'https://images.unsplash.com/photo-1505253216365-3bb371f9a88f?auto=format&fit=crop&w=1200&q=80',
      price: 950,
      tag: 'bestseller',
    },
    {
      id: 'almond-croissant',
      name: 'Almond Croissant',
      description: 'Slow laminated, roasted almond frangipane, powdered sugar.',
      image:
        'https://images.unsplash.com/photo-1541599188778-cdc73298e8f8?auto=format&fit=crop&w=1200&q=80',
      price: 240,
      tag: 'new',
    },
    {
      id: 'berry-tart',
      name: 'Berry Panna Cotta Tart',
      description: 'Vanilla bean panna cotta, jammy berries, crisp shell.',
      image:
        'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
      price: 260,
      tag: 'eggless',
    },
  ],
}

