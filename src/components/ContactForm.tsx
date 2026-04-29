// Contact form powered by Tally (https://tally.so)
// Tally handles submission, email notifications, and Google Sheets syncing.
// No server-side form logic is needed in this component.

export default function ContactForm() {
  return (
    <section id="contact" className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Check Category Availability</h2>
          <p className="text-gray-600">
            Tell us about your business and we&apos;ll follow up about category availability, fit for
            the current Lake County mailer, pricing, and next steps.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">

          {/* Tally embed */}
          {/*
            Replace the src URL below with your real Tally embed URL after creating your form.
            Example: https://tally.so/embed/wgZd6Q?alignLeft=1&hideTitle=1&transparentBackground=1

            Tally form should collect:
              Required: Name, Business Name, Business Category, Email
              Required checkbox: "I understand this is advertising exposure and does not guarantee sales or ROI."
              Optional: Phone, Website, Business Service Area, Message
            Helper text for Business Service Area:
              "Tell us where your business serves customers. This does not select the mailing route."
          */}
          <iframe
            src="https://tally.so/embed/YOUR_FORM_ID?alignLeft=1&hideTitle=1&transparentBackground=1"
            width="100%"
            height="600"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Check Category Availability"
            className="w-full"
          />

        </div>

        {/* Post-submit note */}
        <p className="text-center text-sm text-gray-500 mt-5 leading-relaxed">
          After you submit, we&apos;ll review your business category, service area, and fit for the
          current Lake County mailer — then follow up with availability, pricing, and next steps.
        </p>

        {/* Disclaimer */}
        <div className="mt-5 bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-600 leading-relaxed text-center">
          RouteReach Local provides local advertising exposure and QR engagement tracking.
          Sales, leads, calls, and ROI are not guaranteed. Mailing timing depends on advertiser
          participation, route planning, print readiness, and proof approval.
        </div>

      </div>
    </section>
  )
}
