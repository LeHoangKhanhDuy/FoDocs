import { memo } from 'react'
import { Eye, FileSignature, FileText } from 'lucide-react'
import { Badge, type BadgeProps } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'
import { formatCurrency, dateLabel } from '@/lib/format'
import { DOCUMENT_KINDS, type Doc, type Status } from '@/modules/documents/types/documents.types'
import { total } from '@/modules/documents/utils/pricing.utils'
const COLUMNS = ['Tên tài liệu', 'Khách hàng', 'Ngày lập', 'Tổng tiền', 'Trạng thái', '']
const STATUS_TONE: Record<Status, BadgeProps['tone']> = { 'Bản nháp': 'violet', 'Đã gửi': 'info', 'Đã duyệt': 'primary' }
interface Props {
  rows: Doc[]
  onOpen: (d: Doc) => void
}
export const DocumentTable = memo(function DocumentTable({ rows, onOpen }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1040px] border-collapse text-left whitespace-nowrap max-[601px]:min-w-[700px] [&_th]:border-y [&_th]:border-slate-100 [&_th]:bg-slate-50 [&_th]:p-2.5 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:tracking-wider [&_th]:text-slate-500 [&_th]:uppercase [&_td]:border-b [&_td]:border-slate-100 [&_td]:px-2.5 [&_td]:py-3 [&_td]:text-xs [&_td]:text-slate-600 [&_tr>:first-child]:pl-5 [&_tbody_tr:hover]:bg-slate-50">
        <thead>
          <tr>
            {COLUMNS.map((t) => (
              <th key={t} scope="col" className={cn(t === 'Tổng tiền' && 'text-center')}>
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((d) => (
            <tr key={d.id} onClick={() => onOpen(d)} className="cursor-pointer">
              <td>
                <button
                  className="flex items-center gap-3 text-left [&_b]:block [&_b]:text-[13px] [&_b]:font-semibold [&_b]:text-slate-800 [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_small]:text-slate-500"
                  onClick={(e) => {
                    e.stopPropagation()
                    onOpen(d)
                  }}
                >
                  <span
                    className={cn(
                      'inline-grid h-[38px] w-[34px] place-items-center rounded-lg',
                      d.kind === DOCUMENT_KINDS[0] ? 'bg-sky-50 text-sky-700' : 'bg-violet-50 text-violet-600',
                    )}
                  >
                    {d.kind === DOCUMENT_KINDS[0] ? <FileText size={18} /> : <FileSignature size={18} />}
                  </span>
                  <span>
                    <b>{d.title}</b>
                    <small>{d.code}</small>
                  </span>
                </button>
              </td>
              <td>{d.client}</td>
              <td>{dateLabel(d.date)}</td>
              <td className="text-center font-semibold tabular-nums">{formatCurrency(total(d))}</td>
              <td>
                <Badge dot tone={STATUS_TONE[d.status]}>
                  {d.status}
                </Badge>
              </td>
              <td>
                <button
                  className="grid size-7 place-items-center rounded-md text-slate-500 hover:bg-emerald-50 hover:text-emerald-700"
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
