const benefits = [
  {
    icon: '💰',
    title: 'Lower Cost Than a Solo Campaign',
    body: 'By sharing the postcard with other non-competing businesses, each advertiser pays for their spot — not the full cost of design, printing, postage, and route coordination.',
  },
  {
    icon: '🏡',
    title: 'Reaches Lake County Homeowners',
    body: 'Postcards go directly to homeowner mailboxes on selected Lake County routes — the same homeowners who hire local service businesses.',
  },
  {
    icon: '🔒',
    title: 'One Business Per Category',
    body: 'No competing businesses share your card. Your category is exclusive to you for that mailing.',
  },
  {
    icon: '📊',
    title: 'QR Scan Tracking',
    body: 'Each advertiser gets a unique QR code. Scan data gives you a way to measure engagement from the mailing. Scans do not guarantee sales or calls.',
  },
  {
    icon: '🎨',
    title: 'Ad Layout Handled for You',
    body: 'Provide your logo, offer, and contact details. A clean ad layout is built for you — no outside designer needed.',
  },
  {
    icon: '🔄',
    title: 'Repeat Local Visibility',
    body: 'Consistent mailings to the same routes help your business name become familiar in the neighborhoods you serve.',
  },
]

export default function Benefits() {
  return (
    <section id="benefits" className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Why It Works for Local Businesses</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Shared postcard advertising is a practical option for local businesses that want consistent
            neighborhood visibility without the cost of a solo direct mail campaign.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all duration-150"
            >
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{b.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
