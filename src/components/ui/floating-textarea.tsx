'use client'

import * as React from 'react'
import {cn} from '@components/lib/utils'

interface FloatingTextareaProps extends React.ComponentProps<'textarea'> {
  label: string
}

function FloatingTextarea({
  className,
  label,
  id,
  value,
  onFocus,
  onBlur,
  onChange,
  ...props
}: FloatingTextareaProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const [isFocused, setIsFocused] = React.useState(false)
  const [hasValue, setHasValue] = React.useState(false)

  // Sync hasValue with the actual textarea value
  React.useEffect(() => {
    if (textareaRef.current) {
      setHasValue(textareaRef.current.value.length > 0)
    }
  }, [value])

  const isFloating = isFocused || hasValue

  return (
    <div className="relative">
      <textarea
        {...props}
        ref={textareaRef}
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
          setHasValue(e.target.value.length > 0)
          onBlur?.(e)
        }}
        onChange={(e) => {
          setHasValue(e.target.value.length > 0)
          onChange?.(e)
        }}
      />
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-3 text-gray-500 transition-all duration-200',
          isFloating ? 'top-2 text-xs' : 'top-4 text-base',
        )}
      >
        {label}
      </label>
    </div>
  )
}

export {FloatingTextarea}
