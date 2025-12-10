'use client'

import * as React from 'react'
import {cn} from '@components/lib/utils'

interface FloatingTextareaProps extends React.ComponentProps<'textarea'> {
  label: string
}

/**
 * Textarea with floating label that animates on focus/value.
 * Uses `text-gray-700` for label contrast on light backgrounds.
 */
const FloatingTextarea = React.forwardRef<HTMLTextAreaElement, FloatingTextareaProps>(
  ({className, label, id, value, onFocus, onBlur, onChange, ...props}, ref) => {
    const [isFocused, setIsFocused] = React.useState(false)

    // Check if value exists - works with both controlled value prop and uncontrolled input
    const hasValue = value !== undefined && value !== null && String(value).length > 0

    const isFloating = isFocused || hasValue

    return (
      <div className="relative">
        <textarea
          {...props}
          ref={ref}
          id={id}
          value={value}
          data-slot="textarea"
          className={cn(
            'border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex min-h-24 w-full rounded-md border bg-white px-3 pt-6 pb-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            className,
          )}
          onFocus={(e) => {
            setIsFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setIsFocused(false)
            onBlur?.(e)
          }}
          onChange={(e) => {
            onChange?.(e)
          }}
        />
        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute left-3 text-gray-700 transition-all duration-200',
            isFloating ? 'top-2 text-xs' : 'top-4 text-base',
          )}
        >
          {label}
        </label>
      </div>
    )
  },
)

FloatingTextarea.displayName = 'FloatingTextarea'

export {FloatingTextarea}
