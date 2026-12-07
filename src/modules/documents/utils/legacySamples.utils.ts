import { type Doc, type Status } from '@/modules/documents/types/documents.types'
import { DOCUMENT_TEMPLATES, scheduleFor } from '@/modules/documents/utils/templates.utils'

const LEGACY_KINDS: Doc['kind'][] = ['Báo giá', 'Hợp đồng thiết kế', 'Hợp đồng thuê', 'Hợp đồng sử dụng']
const LEGACY_SAMPLES: [number, string, string, number, Status][] = [
  [0, 'Báo giá website thương mại điện tử', 'An Nhiên Store', 24500000, 'Đã gửi'],
  [1, 'Hợp đồng thiết kế website doanh nghiệp', 'Minh Phát Group', 32000000, 'Đã duyệt'],
  [2, 'Hợp đồng thuê website bán hàng', 'Mộc Studio', 6000000, 'Đã duyệt'],
  [0, 'Báo giá thiết kế landing page', 'Luna Beauty', 8500000, 'Bản nháp'],
  [3, 'Hợp đồng sử dụng dịch', 'An Việt Travel', 12000000, 'Đã gửi'],
  [0, 'Báo giá nâng cấp website', 'Nội thất Mộc An', 15000000, 'Bản nháp'],
]
const EARLY_TERMS = [
  'Báo giá có hiệu lực trong 15 ngày kể từ ngày lập.\nTiến độ thực hiện và lịch thanh toán do hai bên thống nhất khi ký hợp đồng.',
  '1. Phạm vi thiết kế\nBên A thực hiện các hạng mục thiết kế website cho Bên B theo bảng dịch vụ.\n2. Bàn giao và nghiệm thu\nHai bên thống nhất tiến độ và tiêu chí nghiệm thu bằng văn bản trước khi triển khai.\n3. Thanh toán và bảo hành\nHai bên xác nhận lịch thanh toán, thời hạn bảo hành và phạm vi hỗ trợ trước khi ký.',
  '1. Dịch vụ cho thuê\nBên A cung cấp website và duy trì vận hành cho Bên B theo các hạng mục đã thống nhất.\n2. Thời hạn và phí thuê\nHai bên ghi nhận thời hạn thuê, kỳ thanh toán và điều kiện gia hạn trước khi ký.\n3. Kết thúc dịch vụ\nHai bên thống nhất việc xuất dữ liệu và thu hồi quyền truy cập khi hết hạn.',
  '1. Quyền sử dụng\nBên A cấp cho Bên B quyền sử dụng website trong phạm vi hai bên thỏa thuận.\n2. Trách nhiệm sử dụng\nBên B quản lý tài khoản truy cập và nội dung đăng tải. Bên A hỗ trợ vận hành theo phạm vi dịch vụ.\n3. Thời hạn và phí dịch vụ\nHai bên xác nhận thời hạn sử dụng, kỳ thanh toán và điều kiện chấm dứt trước khi ký.',
]
export function isOriginalSample(d: Doc) {
  const index = LEGACY_SAMPLES.findIndex(
    ([kind, title, client, price, status]) =>
      d.kind === LEGACY_KINDS[kind] &&
      d.title === title &&
      d.client === client &&
      d.status === status &&
      d.items.length === 1 &&
      d.items[0].name === title &&
      d.items[0].price === price &&
      d.items[0].quantity === 1,
  )
  if (index < 0 || d.tax !== 0 || d.supplier !== 'FoTech Solutions') return false
  if ([d.address, d.taxId, d.representative, d.supplierAddress, d.supplierTax, d.supplierRep, d.clientRole, d.supplierRole, d.clientEmail, d.supplierEmail].some(Boolean))
    return false
  const codes = ['BG-001', 'TK-001', 'TH-001', 'BG-002', 'SD-001', 'BG-003']
  if (d.code.replace(/-\d{4}-/, '-') !== codes[index]) return false
  if (!d.schedule) return d.terms === EARLY_TERMS[LEGACY_KINDS.indexOf(d.kind)]
  if (d.terms !== DOCUMENT_TEMPLATES[d.kind] || !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) return false
  const defaults = scheduleFor(d.kind, d.date)
  return (Object.keys(defaults) as (keyof typeof defaults)[]).every((key) => d.schedule?.[key] === defaults[key])
}
