import { memo } from 'react'
import { Eye, FileSignature, FileText } from 'lucide-react'
import { Badge, type BadgeProps } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'
import { formatCurrency, dateLabel } from '@/lib/format'
import { DOCUMENT_KINDS, type Doc, type Status } from '@/modules/documents/types/documents.types'
import { total } from '@/modules/documents/utils/pricing.utils'
const COLUMNS = ['Tên tài liệu', 'Khách hàng', 'Ngày lập', 'Trạng thái', '']
const STATUS_TONE: Record<Status, BadgeProps['tone']> = { 'Bản nháp': 'violet', 'Đã gửi': 'info', 'Đã duyệt': 'primary' }
interface Props {
  rows: Doc[]
  onOpen: (d: Doc) => void
}
export const DocumentTable = memo(function DocumentTable({ rows, onOpen }: Props) {
  return (
    <div className="table-scroll">
      <table className="docs">
        <thead>
          <tr>
            {COLUMNS.map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((d) => (
            <tr key={d.id} onClick={() => onOpen(d)} className="cursor-pointer">
              <td>
                <button
                  className="doc-title"
                  onClick={(e) => {
                    e.stopPropagation()
                    onOpen(d)
                  }}
                >
                  <span className={cn('doc-icon', d.kind === DOCUMENT_KINDS[0] ? 'blue' : 'purple')}>
                    {d.kind === DOCUMENT_KINDS[0] ? <FileText size={18} /> : <FileSignature size={18} />}
                  </span>
                  <span>
                    <b>{d.title}</b>
                    <small>
                      {d.code} <i>·</i> {formatCurrency(total(d))}
                    </small>
                  </span>
                </button>
              </td>
              <td>{d.client}</td>
              <td className="date">{dateLabel(d.date)}</td>
              <td>
                <Badge dot tone={STATUS_TONE[d.status]}>
                  {d.status}
                </Badge>
              </td>
              <td>
                <button
                  className="row-open"
                  aria-label={'Xem ' + d.code}
                  onClick={(e) => {
                    e.stopPropagation()
                    onOpen(d)
                  }}
                >
                  <Eye size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
})
