'use client'

import {useState, Suspense} from 'react'
import {useSearchParams} from 'next/navigation'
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
 * Inner form component that uses useSearchParams.
 */
function RSVPFormInner() {
  const searchParams = useSearchParams()
  const guestFromQuery = searchParams.get('guest') || ''

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submittedAttending, setSubmittedAttending] = useState<'yes' | 'no' | null>(null)
  const [submittedWishes, setSubmittedWishes] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: guestFromQuery,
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
      <Card className="mx-auto w-full max-w-[440px] bg-white/20 backdrop-blur-sm">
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

/**
 * RSVP form component with validation and API submission.
 * Collects attendance status, number of guests, and optional notes.
 * Sends data to `/api/rsvp` endpoint and displays success/error feedback.
 * Wrapped in Suspense to support static generation.
 *
 * @component
 * @example
 * ```tsx
 * <RSVPForm />
 * ```
 */
export default function RSVPForm() {
  return (
    <Suspense fallback={<RSVPFormLoading />}>
      <RSVPFormInner />
    </Suspense>
  )
}

/**
 * Loading skeleton for RSVP form.
 */
function RSVPFormLoading() {
  return (
    <Card className="mx-auto w-full max-w-[440px] bg-white/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>RSVP</CardTitle>
        <CardDescription>
          Please let us know if you will be attending our special day.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="animate-pulse space-y-4">
          <div className="h-12 rounded bg-white/20" />
          <div className="h-12 rounded bg-white/20" />
          <div className="flex gap-2">
            <div className="h-10 flex-1 rounded bg-white/20" />
            <div className="h-10 flex-1 rounded bg-white/20" />
          </div>
          <div className="h-24 rounded bg-white/20" />
        </div>
      </CardContent>
    </Card>
  )
}
