'use client'

import { useState, FormEvent, ChangeEvent } from 'react'

interface FormData {
  name: string
  businessName: string
  businessCategory: string
  email: string
  phone: string
  website: string
  serviceArea: string
  message: string
  disclaimer: boolean
}

interface FormErrors {
  name?: string
  businessName?: string
  businessCategory?: string
  email?: string
  disclaimer?: string
}

const businessCategories = [
  'Pressure Washing',
  'Lawn Care',
  'Pool Service',
  'Pest Control',
  'HVAC',
  'Plumbing',
  'Roofing',
  'Garage Doors',
  'Junk Removal',
  'Mobile Detailing',
  'Real Estate',
  'Restaurant / Food Service',
  'Bakery',
  'Salon / Spa',
  'Barber',
  'Pet Grooming',
  'Other',
]

const initialFormData: FormData = {
  name: '',
  businessName: '',
  businessCategory: '',
  email: '',
  phone: '',
  website: '',
  serviceArea: '',
  message: '',
  disclaimer: false,
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Name is required.'
  if (!data.businessName.trim()) errors.businessName = 'Business name is required.'
  if (!data.businessCategory) errors.businessCategory = 'Please select a business category.'
  if (!data.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!data.disclaimer) errors.disclaimer = 'You must acknowledge this before submitting.'
  return errors
}

// Reusable field label component
function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-gray-700 mb-1.5">
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  )
}

// Reusable field error message
function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-red-500 text-xs mt-1">{message}</p>
}

// Input class builder
function inputClass(hasError: boolean) {
  return `w-full border rounded-lg px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
    hasError ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
  }`
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const target = e.target
    const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value
    setFormData((prev) => ({ ...prev, [target.name]: value }))
    // Clear the field-level error as user types
    if (errors[target.name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [target.name]: undefined }))
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setServerError('')

    const validationErrors = validate(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      // Scroll to first error
      const firstErrorField = document.querySelector('[data-has-error="true"]')
      firstErrorField?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || 'Submission failed.')
      }

      setStatus('success')
    } catch (err) {
      setStatus('error')
      setServerError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or contact us directly.'
      )
    }
  }

  // Success state
  if (status === 'success') {
    return (
      <section id="contact" className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-green-200 rounded-2xl p-10 shadow-sm text-center">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Request Received</h2>
            <p className="text-gray-600 leading-relaxed max-w-md mx-auto">
              Thanks for your interest in RouteReach Local. We'll review your submission and follow up
              to discuss category availability and next steps.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Check Category Availability</h2>
          <p className="text-gray-600">
            Tell us about your business and we'll confirm whether your category is still available
            for the current campaign.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5"
        >

          {/* Name + Business Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div data-has-error={!!errors.name}>
              <Label htmlFor="name" required>Name</Label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={inputClass(!!errors.name)}
              />
              <FieldError message={errors.name} />
            </div>
            <div data-has-error={!!errors.businessName}>
              <Label htmlFor="businessName" required>Business Name</Label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                autoComplete="organization"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Your business name"
                className={inputClass(!!errors.businessName)}
              />
              <FieldError message={errors.businessName} />
            </div>
          </div>

          {/* Business Category */}
          <div data-has-error={!!errors.businessCategory}>
            <Label htmlFor="businessCategory" required>Business Category</Label>
            <select
              id="businessCategory"
              name="businessCategory"
              value={formData.businessCategory}
              onChange={handleChange}
              className={inputClass(!!errors.businessCategory)}
            >
              <option value="">Select your category...</option>
              {businessCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <FieldError message={errors.businessCategory} />
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div data-has-error={!!errors.email}>
              <Label htmlFor="email" required>Email</Label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass(!!errors.email)}
              />
              <FieldError message={errors.email} />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 000-0000"
                className={inputClass(false)}
              />
            </div>
          </div>

          {/* Website + Service Area */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="website">Website</Label>
              <input
                id="website"
                name="website"
                type="url"
                autoComplete="url"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://yourbusiness.com"
                className={inputClass(false)}
              />
            </div>
            <div>
              <Label htmlFor="serviceArea">Business Service Area</Label>
              <input
                id="serviceArea"
                name="serviceArea"
                type="text"
                value={formData.serviceArea}
                onChange={handleChange}
                placeholder="e.g. Eustis, Leesburg, Tavares"
                className={inputClass(false)}
              />
              <p className="text-xs text-gray-400 mt-1">
                Tell us where your business serves customers. This does not select the mailing route.
              </p>
            </div>
          </div>

          {/* Message */}
          <div>
            <Label htmlFor="message">Message</Label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Any questions or details you'd like to share..."
              className={`${inputClass(false)} resize-none`}
            />
          </div>

          {/* Disclaimer checkbox */}
          <div
            data-has-error={!!errors.disclaimer}
            className={`rounded-xl p-4 border ${errors.disclaimer ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="disclaimer"
                checked={formData.disclaimer}
                onChange={handleChange}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 flex-shrink-0 cursor-pointer"
              />
              <span className="text-sm text-gray-700 leading-relaxed">
                I understand this is advertising exposure and does not guarantee sales or ROI.{' '}
                <span className="text-red-500">*</span>
              </span>
            </label>
            <FieldError message={errors.disclaimer} />
          </div>

          {/* Server-level error */}
          {status === 'error' && serverError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{serverError}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-sm shadow-sm"
          >
            {status === 'loading' ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Sending...
              </span>
            ) : (
              'Check My Category Availability'
            )}
          </button>

          <p className="text-center text-xs text-gray-400">
            Fields marked <span className="text-red-500">*</span> are required. We do not share your information.
          </p>

          {/* What happens after submit */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-600 leading-relaxed">
            <span className="font-semibold text-gray-700">After you submit,</span> we'll review your
            business category, confirm whether your category is still available, and send current
            campaign details including estimated route area, homes mailed, pricing, and next steps.
          </div>
        </form>
      </div>
    </section>
  )
}
