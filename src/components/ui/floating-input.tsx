'use client'

import * as React from 'react'
import {cn} from '@components/lib/utils'

interface FloatingInputProps extends React.ComponentProps<'input'> {
  label: string
}

function FloatingInput({
  className,
  label,
  id,
  value,
  onFocus,
  onBlur,
  onChange,
  ...props
}: FloatingInputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isFocused, setIsFocused] = React.useState(false)
  const [hasValue, setHasValue] = React.useState(false)

  // Sync hasValue with the actual input value
  React.useEffect(() => {
    if (inputRef.current) {
      setHasValue(inputRef.current.value.length > 0)
    }
  }, [value])

  const isFloating = isFocused || hasValue

  return (
    <div className="relative">
      <input
        {...props}
        ref={inputRef}
        id={id}
        value={value}
        data-slot="input"
        className={cn(
          'peer file:text-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-12 w-full min-w-0 rounded-md border bg-white px-3 pt-4 pb-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
          'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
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
          isFloating ? 'top-1 text-xs' : 'top-1/2 -translate-y-1/2 text-base',
        )}
      >
        {label}
      </label>
    </div>
  )
}

export {FloatingInput}
