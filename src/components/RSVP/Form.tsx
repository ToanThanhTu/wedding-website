'use client'

import {useState} from 'react'
import * as z from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import {Controller, useForm} from 'react-hook-form'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@components/ui/card'
import {Field, FieldError, FieldGroup} from '@components/ui/field'
import {cn} from '@components/lib/utils'
import {Button} from '@components/ui/button'
import {FloatingInput} from '@components/ui/floating-input'
import {FloatingTextarea} from '@components/ui/floating-textarea'

/** RSVP form validation schema */
const formSchema = z.object({
  name: z.string().min(1, 'Please enter your name'),
  guests: z.string().optional(),
  attending: z.enum(['yes', 'no'], {
    error: 'Please select an option',
  }),
  notes: z.string().max(500).optional(),
})

/**
 * RSVP form component with validation and API submission.
 * Collects guest name, attendance status, number of guests, and optional notes.
 * Sends data to `/api/rsvp` endpoint and displays success/error feedback.
 *
 * @component
 * @example
 * ```tsx
 * <RSVPForm />
 * ```
 */
export default function RSVPForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      guests: '',
      attending: 'no',
      notes: '',
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Convert guests string to number for API
      const submitData = {
        ...data,
        guests: data.guests ? parseInt(data.guests, 10) : 0,
      }

      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit RSVP')
      }

      setSubmitStatus('success')
      form.reset()

      // Scroll to gallery teaser section after short delay
      setTimeout(() => {
        const gallerySection = document.querySelector('#gallery-teaser')
        if (gallerySection) {
          gallerySection.scrollIntoView({behavior: 'smooth'})
        }
      }, 1500)

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="mx-auto w-full max-w-[440px] bg-white/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>RSVP</CardTitle>
        <CardDescription>
          Please let us know if you will be attending our special day.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="rsvp-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({field, fieldState}) => (
                <Field data-invalid={fieldState.invalid}>
                  <FloatingInput
                    {...field}
                    id="form-name"
                    label="Full Name"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="guests"
              control={form.control}
              render={({field, fieldState}) => (
                <Field data-invalid={fieldState.invalid}>
                  <FloatingInput
                    {...field}
                    id="form-guests"
                    type="number"
                    label="No. of Guests"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="attending"
              control={form.control}
              render={({field, fieldState}) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        'flex-1 transition-colors',
                        field.value === 'yes'
                          ? 'bg-emerald-900 text-white hover:bg-emerald-800'
                          : 'bg-white text-black hover:bg-gray-100',
                      )}
                      onClick={() => field.onChange('yes')}
                    >
                      Attending
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        'flex-1 transition-colors',
                        field.value === 'no'
                          ? 'bg-emerald-900 text-white hover:bg-emerald-800'
                          : 'bg-white text-black hover:bg-gray-100',
                      )}
                      onClick={() => field.onChange('no')}
                    >
                      Not Attending
                    </Button>
                  </div>
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="notes"
              control={form.control}
              render={({field, fieldState}) => (
                <Field data-invalid={fieldState.invalid}>
                  <FloatingTextarea
                    {...field}
                    id="form-notes"
                    label="Notes or wishes (optional)"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <div className="flex w-full flex-col gap-4">
          {submitStatus === 'success' && (
            <p className="text-center text-sm text-green-600">
              Thank you! Your RSVP has been sent successfully.
            </p>
          )}
          {submitStatus === 'error' && (
            <p className="text-center text-sm text-red-600">
              Sorry, there was an error submitting your RSVP. Please try again.
            </p>
          )}

          <Field orientation="horizontal">
            <Button
              type="button"
              variant="outline"
              onClick={() => form.reset()}
              disabled={isSubmitting}
            >
              Clear
            </Button>
            <Button
              type="submit"
              className="bg-emerald-900"
              form="rsvp-form"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
          </Field>
        </div>
      </CardFooter>
    </Card>
  )
}
