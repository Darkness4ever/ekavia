export type MenuTag = 'bestseller' | 'new' | 'eggless' | 'seasonal'

export type Allergen = 'gluten' | 'nuts' | 'dairy' | 'soy' | 'eggs'

export interface MenuCategory {
  id: string
  title: string
  description?: string
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  categoryId: string
  tags?: MenuTag[]
  allergens?: Allergen[]
  pairing?: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  tags?: string[]
  category?: string
}

export interface Testimonial {
  quote: string
  name: string
  title?: string
}

export interface SignaturePick {
  id: string
  name: string
  description: string
  image: string
  price: number
  tag?: MenuTag
}

export interface Hours {
  label: string
  time: string
}

export interface SiteInfo {
  phone: string
  whatsapp?: string
  address: string
  mapLink: string
  instagram: string
  email: string
  hours: Hours[]
  faqs: { question: string; answer: string }[]
  testimonials: Testimonial[]
  signaturePicks: SignaturePick[]
}

