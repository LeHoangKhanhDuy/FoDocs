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
function sequenceNumber(code: string, base: string) {
  if (code === base) return 1
  if (!code.startsWith(base + '-')) return 0
  const suffix = code.slice(base.length + 1)
  const n = Number(suffix)
  return Number.isSafeInteger(n) && n >= 2 && suffix === String(n).padStart(2, '0') ? n : 0
}
export function hasAutomaticCode(doc: Doc) {
  return sequenceNumber(doc.code, documentCode(doc.kind, doc.date)) > 0
}
export function nextDocumentCode(kind: Kind, date: string, docs: Doc[], excludeId?: string) {
  const base = documentCode(kind, date)
  const last = docs.reduce((max, doc) => (doc.id === excludeId ? max : Math.max(max, sequenceNumber(doc.code.trim(), base))), 0)
  return last === 0 ? base : base + '-' + String(last + 1).padStart(2, '0')
}
export function createDocument(kind: Kind, date = localDate(), docs: Doc[] = [], excludeId?: string): Doc {
  return {
    id: crypto.randomUUID(),
    code: nextDocumentCode(kind, date, docs, excludeId),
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
        price: NaN,
      },
    ],
    tax: 0,
    terms: DOCUMENT_TEMPLATES[kind],
    schedule: scheduleFor(kind, date),
  }
}
