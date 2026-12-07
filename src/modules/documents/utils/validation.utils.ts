import type { Doc } from '@/modules/documents/types/documents.types'
import { hasAutomaticCode } from '@/modules/documents/utils/documents.utils'

export type FieldErrors = Record<string, string>

export function validateDocument(d: Doc, docs: Doc[]): FieldErrors {
  const errors: FieldErrors = {}
  function required(key: string, value: string | undefined, label: string) {
    if (!value?.trim()) errors[key] = 'Vui lòng nhập ' + label + '.'
  }
  function integer(key: string, value: number, label: string, min: number, max?: number) {
    if (!Number.isFinite(value)) errors[key] = 'Vui lòng nhập ' + label + '.'
    else if (!Number.isSafeInteger(value) || value < min || (max !== undefined && value > max))
      errors[key] = max === undefined ? 'Nhập số nguyên từ ' + min + ' trở lên.' : 'Nhập số nguyên từ ' + min + ' đến ' + max + '.'
  }
  required('code', d.code, 'mã tài liệu')
  required('title', d.title, 'tên tài liệu')
  if (!hasAutomaticCode(d) && docs.some((other) => other.id !== d.id && other.code.trim() === d.code.trim())) errors.code = 'Mã tài liệu đã được sử dụng.'
  required('supplier', d.supplier, 'tên đơn vị')
  required('client', d.client, 'tên khách hàng')
  required('supplierRep', d.supplierRep, 'người đại diện')
  required('representative', d.representative, 'người đại diện')
  for (const key of ['supplierEmail', 'clientEmail'] as const) {
    required(key, d[key], 'email liên hệ')
    if (d[key]?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d[key].trim())) errors[key] = 'Nhập email đúng định dạng, ví dụ ten@congty.vn.'
  }
  d.items.forEach((item, i) => {
    const task = d.kind === 'Báo giá'
    required('name-' + i, item.name, task ? 'tên công việc' : 'tên hạng mục')
    if (task) {
      integer('completionDays-' + i, item.completionDays ?? NaN, 'thời gian hoàn thành', 1)
      integer('warrantyDays-' + i, item.warrantyDays ?? NaN, 'thời gian bảo hành', 0)
    }
    integer('price-' + i, item.price, 'đơn giá', 0)
    integer('quantity-' + i, item.quantity, 'số lượng', 1)
  })
  if (!Number.isFinite(d.tax) || d.tax < 0 || d.tax > 100 || Math.abs(d.tax * 100 - Math.round(d.tax * 100)) > 1e-8)
    errors.tax = 'Nhập thuế từ 0 đến 100%, tối đa hai chữ số thập phân.'
  const s = d.schedule
  if (s) {
    const delivery = d.kind === 'Hợp đồng thiết kế' || d.kind === 'Hợp đồng mua bán'
    if (delivery || d.kind === 'Báo giá') integer('advance', s.advance, 'tỷ lệ tạm ứng', 0, 100)
    if (d.kind !== 'Báo giá') integer('paymentDays', s.paymentDays, 'hạn thanh toán', 1)
    if (delivery) {
      integer('review', s.review, 'thời gian phản hồi nghiệm thu', 1)
      integer('warranty', s.warranty, 'thời gian bảo hành', 1)
    }
  }
  return errors
}
