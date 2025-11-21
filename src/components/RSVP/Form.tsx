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
import {Field, FieldError, FieldGroup, FieldLabel} from '@components/ui/field'
import {Input} from '@components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@components/ui/dropdown-menu'
import {Button} from '@components/ui/button'
import {Textarea} from '@components/ui/textarea'

/** RSVP form validation schema */
const formSchema = z.object({
  name: z.string().min(1, 'Please enter your name'),
  guests: z.number().min(0).max(10).optional(),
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
      guests: 0,
      attending: 'no',
      notes: '',
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to submit RSVP')
      }

      setSubmitStatus('success')
      form.reset()

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } catch (error) {
      console.error('Error submitting RSVP:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="mx-auto w-full max-w-[440px]">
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
                  <FieldLabel htmlFor="form-name">Name</FieldLabel>
                  <Input
                    {...field}
                    id="form-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Foo Bar"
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
                  <FieldLabel htmlFor="form-guests">No. of Guests</FieldLabel>
                  <Input
                    {...field}
                    id="form-guests"
                    type="number"
                    aria-invalid={fieldState.invalid}
                    placeholder="0"
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 0)}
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
                  <div className="flex gap-4">
                    <FieldLabel htmlFor="form-attending">Attending</FieldLabel>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="bg-white text-black">
                          {field.value.charAt(0).toUpperCase() + field.value.slice(1)}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuItem onClick={() => field.onChange('yes')}>
                          Yes
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => field.onChange('no')}>No</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
                  <FieldLabel htmlFor="form-notes">Notes</FieldLabel>
                  <Textarea
                    {...field}
                    id="form-notes"
                    aria-invalid={fieldState.invalid}
                    placeholder="Any notes for us?"
                    className="h-24"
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
