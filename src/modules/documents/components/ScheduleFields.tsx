import { FormInput } from '@/components/ui/FormInput'
import type { FieldErrors } from '@/modules/documents/utils/validation.utils'
import { DocumentDateField } from '@/modules/documents/components/DocumentDateField'
import { DOCUMENT_KINDS, type Doc, type Schedule } from '@/modules/documents/types/documents.types'
interface Props {
  errors: FieldErrors
  d: Doc
  patch: (v: Partial<Doc>) => void
}
export function ScheduleFields({ d, patch, errors }: Props) {
  function scheduleField(label: string, key: Exclude<keyof Schedule, 'start' | 'end'>, min = 1, max?: number) {
    const s = d.schedule
    if (!s) return null
    return (
      <FormInput
        name={key}
        label={label}
        error={errors[key]}
        placeholder={'Nhập ' + label.toLocaleLowerCase('vi')}
        type="number"
        required
        value={Number.isFinite(s[key]) ? s[key] : ''}
        min={min}
        max={max}
        step={1}
        onChange={(e) =>
          patch({
            schedule: {
              ...s,
              [key]: e.target.valueAsNumber,
            },
          })
        }
      />
    )
  }
  const schedule = d.schedule
  return (
    <>
      {' '}
      {schedule && (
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
            <DocumentDateField label="Từ ngày" value={schedule.start} max={schedule.end} onChange={(start) => patch({ schedule: { ...schedule, start } })} />
            <DocumentDateField label="Đến hết ngày" value={schedule.end} min={schedule.start} onChange={(end) => patch({ schedule: { ...schedule, end } })} />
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
