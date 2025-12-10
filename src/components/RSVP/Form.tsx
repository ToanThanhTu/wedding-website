'use client'

import {useState, useEffect} from 'react'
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
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied'

/** RSVP form validation schema */
const formSchema = z.object({
  fullName: z.string().min(1, 'Please enter your name'),
  guests: z.string().optional(),
  attending: z.enum(['yes', 'no'], {
    error: 'Please select an option',
  }),
  notes: z.string().max(500).optional(),
})

/**
 * RSVP form component with validation and API submission.
 * Collects attendance status, number of guests, and optional notes.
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
  const [submittedAttending, setSubmittedAttending] = useState<'yes' | 'no' | null>(null)
  const [submittedWishes, setSubmittedWishes] = useState(false)
  const [guestName, setGuestName] = useState('')

  // Read guest name from URL query parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setGuestName(params.get('guest') || '')
  }, [])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: guestName,
      guests: '',
      attending: 'no',
      notes: '',
    },
  })

  // Update fullName when guestName loads from URL
  useEffect(() => {
    if (guestName) {
      form.setValue('fullName', guestName)
    }
  }, [guestName, form])

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Convert guests string to number for API
      const submitData = {
        fullName: data.fullName,
        guests: data.guests ? parseInt(data.guests, 10) : 1,
        attending: data.attending,
        notes: data.notes,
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

      setSubmittedAttending(data.attending)
      setSubmittedWishes(!!data.notes?.trim())
      setSubmitStatus('success')

      // Scroll to gallery teaser section after 3 seconds
      setTimeout(() => {
        const gallerySection = document.querySelector('#gallery-teaser')
        if (gallerySection) {
          gallerySection.scrollIntoView({behavior: 'smooth'})
        }
      }, 3000)
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Success state - show different message based on attendance
  if (submitStatus === 'success') {
    return (
      <Card className="mx-auto w-full max-w-[440px] bg-white/30 backdrop-blur-xl">
        <CardContent className="flex flex-col items-center gap-4 py-12">
          {submittedAttending === 'yes' ? (
            <>
              <CheckCircleOutlineIcon className="text-emerald-400" sx={{fontSize: 64}} />
              <h3 className="text-center text-2xl font-semibold text-white">
                We Can&apos;t Wait to See You!
              </h3>
              <p className="text-center text-white/80">
                Thank you for confirming your attendance. We&apos;re so excited to celebrate with
                you!
              </p>
            </>
          ) : (
            <>
              <SentimentDissatisfiedIcon className="text-white/60" sx={{fontSize: 64}} />
              <h3 className="text-center text-2xl font-semibold text-white">
                We&apos;ll Miss You!
              </h3>
              <p className="text-center text-white/80">
                Thank you for letting us know. We&apos;re sorry you can&apos;t make it, but we
                appreciate you taking the time to respond.
              </p>
            </>
          )}
          {submittedWishes && (
            <p className="text-center text-sm text-white/70 italic">Thank you for your wishes!</p>
          )}
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSubmitStatus('idle')
              setSubmittedAttending(null)
              setSubmittedWishes(false)
              form.reset()
            }}
          >
            Submit Another Response
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mx-auto w-full max-w-[440px] bg-white/30 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white">RSVP</CardTitle>
        <CardDescription className="text-white/80">
          Please let us know if you will be attending our special day.
        </CardDescription>
      </CardHeader>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent>
          <FieldGroup>
            <Controller
              name="fullName"
              control={form.control}
              render={({field, fieldState}) => (
                <Field data-invalid={fieldState.invalid}>
                  <FloatingInput
                    {...field}
                    id="form-fullName"
                    type="text"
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
                    label="No. of Guests, including yourself"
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
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        'flex-1 transition-all duration-200',
                        field.value === 'yes'
                          ? 'scale-[1.02] border-white bg-emerald-700 text-white shadow-lg ring-2 ring-white hover:bg-emerald-600'
                          : 'border-gray-300 bg-white/80 text-gray-700 hover:border-gray-400 hover:bg-white',
                      )}
                      onClick={() => field.onChange('yes')}
                    >
                      Attending
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        'flex-1 transition-all duration-200',
                        field.value === 'no'
                          ? 'scale-[1.02] border-white bg-emerald-700 text-white shadow-lg ring-2 ring-white hover:bg-emerald-600'
                          : 'border-gray-300 bg-white/80 text-gray-700 hover:border-gray-400 hover:bg-white',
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
        </CardContent>
        <CardFooter className="pt-6">
          <div className="flex w-full flex-col gap-4">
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
              <Button type="submit" className="bg-emerald-900" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
            </Field>
          </div>
        </CardFooter>
      </form>
    </Card>
  )
}
