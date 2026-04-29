const includedItems = [
  {
    icon: '🔒',
    title: 'Category-Exclusive Placement',
    body: 'Only one business from your category is placed on each postcard. No direct competitors on the same card.',
  },
  {
    icon: '🎨',
    title: 'Clean Ad Layout',
    body: 'An ad layout is built for you using your logo, offer, contact information, and website. You do not need to hire a designer.',
  },
  {
    icon: '📲',
    title: 'Unique QR Code',
    body: 'Each advertiser receives their own QR code linking to their website, offer page, booking page, or contact form.',
  },
  {
    icon: '📊',
    title: 'QR Scan Tracking',
    body: 'After mailing, QR scan data is available so you can see how many people engaged with your code. Scans do not prove sales or calls.',
  },
  {
    icon: '✅',
    title: 'Proof Approval Before Print',
    body: 'You review and approve your ad before the postcard goes to print. Nothing is printed without your sign-off.',
  },
  {
    icon: '📋',
    title: 'Post-Mailing Scan Summary',
    body: 'After the campaign, advertisers receive a summary including estimated homes mailed, target area, and QR scan activity.',
  },
]

export default function WhatIsIncluded() {
  return (
    <section id="whats-included" className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">What's Included</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Here is what each advertiser spot includes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {includedItems.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl p-6 border border-gray-200 flex flex-col gap-3"
            >
              <div className="text-2xl">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 text-base">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
