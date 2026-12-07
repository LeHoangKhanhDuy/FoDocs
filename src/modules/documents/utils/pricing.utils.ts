import type { Doc } from '@/modules/documents/types/documents.types'
export const subtotal = (d: Doc) => d.items.reduce((a, b) => a + b.quantity * b.price, 0)
export const total = (d: Doc) => subtotal(d) + Math.round((subtotal(d) * d.tax) / 100)
