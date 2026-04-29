const steps = [
  {
    number: '1',
    title: 'Advertiser spots are reserved',
    body: 'Businesses submit interest and reserve their category. The card does not go to print until enough spots are filled.',
  },
  {
    number: '2',
    title: 'Business details are collected',
    body: 'Each advertiser provides their logo, offer, contact information, website, and QR destination link.',
  },
  {
    number: '3',
    title: 'Ads are designed and approved',
    body: 'A basic ad layout is built for each advertiser. Each business reviews and approves their ad before print.',
  },
  {
    number: '4',
    title: 'The postcard is printed and mailed',
    body: 'Once all ads are approved, the postcard goes to print and is mailed to the selected homeowner routes.',
  },
  {
    number: '5',
    title: 'Scan activity is reviewed after delivery',
    body: 'Advertisers receive a basic post-mailing summary with estimated homes reached and QR scan data.',
  },
]

export default function CampaignTimeline() {
  return (
    <section id="timeline" className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Typical Campaign Timeline</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Here is how a campaign moves from interest to mailbox. Each step depends on the one before it —
            the postcard only mails after spots are filled and ads are approved.
          </p>
        </div>

        <div className="relative">
          {/* Vertical connecting line on desktop */}
          <div className="hidden sm:block absolute left-6 top-6 bottom-6 w-px bg-gray-200" aria-hidden="true" />

          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={step.number} className="flex gap-5 items-start">
                {/* Step number circle */}
                <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-sm">
                  {step.number}
                </div>
                {/* Content */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 flex-1 min-h-[72px]">
                  <p className="font-semibold text-gray-900 mb-1">{step.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          Timeline varies based on how quickly advertiser spots are filled and how long ad approvals take.
          There is no fixed mailing date until the card is ready to print.
        </p>
      </div>
    </section>
  )
}
