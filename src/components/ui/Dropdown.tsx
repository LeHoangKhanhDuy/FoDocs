import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/cn'
interface Option<T> {
  value: T
  label: string
  count: number
}
interface Props<T extends string> {
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  label: string
}
export function FilterDropdown<T extends string>({ value, options, onChange, label }: Props<T>) {
  return (
    <label className={cn('relative flex h-11 items-center gap-2 rounded-lg border px-3', value ? 'border-primary-300 text-primary-700' : 'border-slate-200 text-slate-600')}>
      <SlidersHorizontal className="size-4" />
      <select aria-label={label} className="appearance-none bg-transparent pr-5 text-sm font-semibold" value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label} ({o.count})
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 size-4" />
    </label>
  )
}
