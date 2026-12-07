import { DatePicker } from '@/components/ui/DatePicker'
import { localDate } from '@/lib/format'

interface Props {
  label: string
  value: string
  min?: string
  max?: string
  onChange: (value: string) => void
}

const asLocalDay = (iso?: string) => (iso ? new Date(iso + 'T00:00:00') : undefined)

export function DocumentDateField({ label, value, min, max, onChange }: Props) {
  return (
    <label>
      {label}
      <DatePicker
        side="auto"
        placeholder="dd/mm/yyyy"
        value={asLocalDay(value)}
        minDate={asLocalDay(min)}
        maxDate={asLocalDay(max)}
        clearable={false}
        onChange={(date) => {
          if (date) onChange(localDate(date))
        }}
      />
    </label>
  )
}
