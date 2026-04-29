const steps = [
  {
    number: '01',
    title: 'Join the Current Lake County Mailer',
    body: 'Current postcard runs are focused on Lake County and nearby Central Florida homeowner routes, including areas such as Eustis, Leesburg, Mount Dora, Tavares, and surrounding communities. Advertisers join the current campaign rather than selecting individual routes.',
  },
  {
    number: '02',
    title: 'Reserve Your Category Spot',
    body: 'Each business category has only one spot per postcard. Once your category is reserved, it is closed for that mailing. No competing businesses share your card.',
  },
  {
    number: '03',
    title: 'Submit Your Details and Approve Your Ad',
    body: 'Provide your logo, offer, contact information, website, and QR destination link. We build a clean ad layout for you. You review and approve it before anything goes to print.',
  },
  {
    number: '04',
    title: 'Mail the Card and Review Scan Activity',
    body: 'Once enough spots are filled and ads are approved, the card is printed and mailed. Each advertiser receives a unique QR code and can review scan activity through a post-mailing summary.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Four straightforward steps from interest to mailbox.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 w-6 h-px bg-gray-300 z-10" />
              )}
              <div className="text-blue-600 text-2xl font-bold mb-4">{step.number}</div>
              <h3 className="font-semibold text-gray-900 mb-2 text-base">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
