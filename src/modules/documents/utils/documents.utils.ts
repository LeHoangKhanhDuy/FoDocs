import { localDate } from '@/lib/format'
import { DOCUMENT_KINDS } from '@/modules/documents/types/documents.types'
import type { Doc, Kind } from '@/modules/documents/types/documents.types'
import { scheduleFor, DOCUMENT_TEMPLATES } from '@/modules/documents/utils/templates.utils'
export const DEFAULT_ITEM_NAME: Record<Kind, string> = {
  'Báo giá': 'Thiết kế website',
  'Hợp đồng thiết kế': 'Thiết kế và phát triển website',
  'Hợp đồng thuê': 'Cho thuê website trọn kỳ',
  'Hợp đồng sử dụng': 'Quyền sử dụng website',
}
export function createDocument(kind: Kind, docs: Doc[]): Doc {
  const i = DOCUMENT_KINDS.indexOf(kind),
    prefix = ['BG', 'TK', 'TH', 'SD'][i] + '-' + new Date().getFullYear() + '-'
  const seq = Math.max(0, ...docs.filter((d) => d.code.startsWith(prefix)).map((d) => Number(d.code.slice(prefix.length)) || 0)) + 1
  return {
    id: crypto.randomUUID(),
    code: prefix + String(seq).padStart(3, '0'),
    title: kind === 'Báo giá' ? 'Báo giá thiết kế website' : kind + ' website',
    kind,
    status: 'Bản nháp',
    date: localDate(),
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
    schedule: scheduleFor(kind, localDate()),
  }
}
