import { useId, type InputHTMLAttributes } from 'react'
interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}
export function FormInput({ label, error, required, ...props }: Props) {
  const id = useId()
  return (
    <label>
      <span>
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-rose-600">
            *
          </span>
        )}
      </span>
      <input
        {...props}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? id : undefined}
        className="aria-invalid:border-rose-600! aria-invalid:focus:outline-rose-600"
      />
      {error && (
        <span id={id} className="text-xs text-rose-700">
          {error}
        </span>
      )}
    </label>
  )
}
