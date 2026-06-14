'use client'

import { AlertCircle } from 'lucide-react'

/**
 * Reusable labeled input — styled to match the site's dark design system.
 * Props: label, name, type, placeholder, register, error, rightElement, hint, id, disabled
 */
export default function AuthInput({
  label,
  name,
  type = 'text',
  placeholder,
  register,
  error,
  rightElement,
  hint,
  id,
  disabled,
  ...rest
}) {
  const inputId = id || name

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-[#999999]"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={inputId}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error
              ? `${inputId}-error`
              : hint
              ? `${inputId}-hint`
              : undefined
          }
          className={[
            'w-full px-3.5 py-2.5 rounded-sm border text-sm bg-[#191919] text-white',
            'transition-all duration-150 outline-none',
            'placeholder:text-[#444444]',
            rightElement ? 'pr-11' : '',
            error
              ? 'border-red-500 ring-1 ring-red-500/30'
              : 'border-[#333333] focus:border-[#ffd119] focus:ring-1 focus:ring-[#ffd119]/20',
            disabled ? 'opacity-40 cursor-not-allowed' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...(register ? register(name) : {})}
          {...rest}
        />

        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {rightElement}
          </div>
        )}
      </div>

      {hint && !error && (
        <p id={`${inputId}-hint`} className="mt-0.5 text-xs text-[#555555]">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="mt-1 flex items-center gap-1 text-xs text-red-400"
        >
          <AlertCircle size={12} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}
