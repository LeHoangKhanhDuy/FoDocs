export interface Schedule {
  start: string
  end: string
  advance: number
  warranty: number
  review: number
  paymentDays: number
}

export const DOCUMENT_KINDS = ['Báo giá', 'Hợp đồng thiết kế', 'Hợp đồng mua bán', 'Hợp đồng sử dụng'] as const
export type Kind = (typeof DOCUMENT_KINDS)[number] | 'Hợp đồng thuê'
export const TEMPLATE_LABELS: Record<Kind, string> = {
  'Báo giá': 'Mẫu báo giá',
  'Hợp đồng thiết kế': 'Hợp đồng thiết kế website',
  'Hợp đồng mua bán': 'Hợp đồng mua bán',
  'Hợp đồng sử dụng': 'Hợp đồng sử dụng',
  'Hợp đồng thuê': 'Hợp đồng thuê',
}
export const DOCUMENT_STATUSES = ['Bản nháp', 'Đã gửi', 'Đã duyệt'] as const
export type Status = (typeof DOCUMENT_STATUSES)[number]
export interface Item {
  name: string
  quantity: number
  completionDays?: number
  warrantyDays?: number
  price: number
}
export interface Doc {
  id: string
  code: string
  title: string
  kind: Kind
  status: Status
  date: string
  client: string
  address: string
  taxId: string
  representative: string
  supplier: string
  supplierAddress: string
  supplierTax: string
  supplierRep: string
  items: Item[]
  tax: number
  schedule?: Schedule
  supplierRole?: string
  clientRole?: string
  supplierEmail?: string
  clientEmail?: string
  terms: string
}

export type DocumentFormState = { mode: 'create' | 'preview'; document: Doc } | null
