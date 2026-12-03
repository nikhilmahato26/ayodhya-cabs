import type { ReactNode } from 'react'

interface FormFieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: ReactNode
}

export function FormField({
  id,
  label,
  required = false,
  error,
  hint,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-navy"
      >
        <span>{label}</span>
        {required ? (
          <span className="ml-1 text-saffron" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {children}

      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs text-muted-ink">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-red-700"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}

export const INPUT_BASE_CLASS =
  'min-h-11 w-full rounded-lg border border-stone bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:border-saffron focus:outline-none disabled:bg-sand/50'

export const INPUT_ERROR_CLASS =
  'border-red-600 focus:border-red-700 bg-red-50/30'
