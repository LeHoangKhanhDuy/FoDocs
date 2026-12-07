import { DOCUMENT_KINDS, type Doc, type Schedule } from '@/modules/documents/types/documents.types'
interface Props {
  d: Doc
  patch: (v: Partial<Doc>) => void
}
export function ScheduleFields({ d, patch }: Props) {
  function scheduleField(label: string, key: keyof Schedule, min = 1, max?: number) {
    const s = d.schedule
    if (!s) return null
    const date = key === 'start' || key === 'end'
    return (
      <label>
        {label}
        <input
          type={date ? 'date' : 'number'}
          required
          value={s[key]}
          min={date ? (key === 'end' ? s.start : undefined) : min}
          max={max}
          step={date ? undefined : 1}
          onChange={(e) =>
            patch({
              schedule: {
                ...s,
                [key]: date ? e.target.value : Number(e.target.value),
              },
            })
          }
        />
      </label>
    )
  }
  return (
    <>
      {' '}
      {d.schedule && (
        <>
          <h3>
            {d.kind === DOCUMENT_KINDS[0]
              ? 'Hiệu lực báo giá'
              : d.kind === DOCUMENT_KINDS[1]
                ? 'Tiến độ và thanh toán'
                : d.kind === 'Hợp đồng mua bán'
                  ? 'Bàn giao và thanh toán'
                  : 'Kỳ dịch vụ và thanh toán'}
          </h3>
          <div className="grid grid-cols-2 gap-3 max-[601px]:grid-cols-1">
            {scheduleField('Từ ngày', 'start')}
            {scheduleField('Đến hết ngày', 'end')}
            {(d.kind === DOCUMENT_KINDS[0] || d.kind === DOCUMENT_KINDS[1] || d.kind === 'Hợp đồng mua bán') && scheduleField('Tạm ứng (%)', 'advance', 0, 100)}
            {d.kind !== DOCUMENT_KINDS[0] && scheduleField('Hạn thanh toán (ngày)', 'paymentDays')}
            {(d.kind === DOCUMENT_KINDS[1] || d.kind === 'Hợp đồng mua bán') && (
              <>
                {scheduleField('Thời gian phản hồi nghiệm thu (ngày)', 'review')}
                {scheduleField('Bảo hành sau nghiệm thu (ngày)', 'warranty')}
              </>
            )}
          </div>
        </>
      )}
    </>
  )
}
