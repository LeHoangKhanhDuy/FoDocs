import { cn } from '@/lib/cn'
interface Props<T extends string> {
  label: string
  labels?: Partial<Record<T, string>>
  options: readonly T[]
  value: T
  onChange: (v: T) => void
}
export function ChoiceGroup<T extends string>({ label, labels, options, value, onChange }: Props<T>) {
  return (
    <fieldset className="col-span-full">
      <legend className="mb-1 text-xs font-semibold text-slate-700">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            className={cn('rounded-lg px-3 py-2 text-xs font-semibold', value === option ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-600')}
            onClick={() => onChange(option)}
          >
            {labels?.[option] ?? option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
