import { localDate } from '@/lib/format'
import { TEMPLATE_LABELS } from '@/modules/documents/types/documents.types'
import type { Doc, Kind } from '@/modules/documents/types/documents.types'
import { scheduleFor, DOCUMENT_TEMPLATES } from '@/modules/documents/utils/templates.utils'
export const DEFAULT_ITEM_NAME: Record<Kind, string> = {
  'Báo giá': 'Thiết kế website',
  'Hợp đồng thiết kế': 'Thiết kế và phát triển website',
  'Hợp đồng mua bán': 'Website và tài liệu bàn giao',
  'Hợp đồng thuê': 'Cho thuê website trọn kỳ',
  'Hợp đồng sử dụng': 'Quyền sử dụng website',
}
const CODE_PREFIX: Record<Kind, string> = { 'Báo giá': 'FSBG', 'Hợp đồng thiết kế': 'FSTK', 'Hợp đồng mua bán': 'FSMB', 'Hợp đồng sử dụng': 'FSSD', 'Hợp đồng thuê': 'TH' }
export function documentCode(kind: Kind, date: string) {
  return CODE_PREFIX[kind] + date.replaceAll('-', '')
}
export function createDocument(kind: Kind, date = localDate()): Doc {
  return {
    id: crypto.randomUUID(),
    code: documentCode(kind, date),
    title: kind === 'Báo giá' ? 'Báo giá' : TEMPLATE_LABELS[kind],
    kind,
    status: 'Bản nháp',
    date,
    client: '',
    address: '',
    taxId: '',
    representative: '',
    supplier: 'FoTech Solutions',
    supplierAddress: '',
    supplierTax: '',
    supplierRep: '',
    items: [
      {
        name: DEFAULT_ITEM_NAME[kind],
        quantity: 1,
        price: 0,
      },
    ],
    tax: 0,
    terms: DOCUMENT_TEMPLATES[kind],
    schedule: scheduleFor(kind, date),
  }
}
